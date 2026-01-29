import { useCallback, useEffect, useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { SystemProgram, Transaction } from '@solana/web3.js';

export type PetState = 'ACTIVE' | 'DORMANT' | 'LOADING' | 'DISCONNECTED';

export interface SolneticState {
    petState: PetState;
    lastActive: number | null; // Timestamp in seconds
    energy: number;
    feed: () => Promise<void>;
    refresh: () => Promise<void>;
    error: string | null;
    isDemoMode: boolean;
    enterDemoMode: () => void;
}

export const useSolneticState = (): SolneticState => {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();
    
    const [petState, setPetState] = useState<PetState>('DISCONNECTED');
    const [lastActive, setLastActive] = useState<number | null>(null);
    const [energy, setEnergy] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [isDemoMode, setIsDemoMode] = useState(false);

    const calculateEnergy = (lastTxTime: number) => {
        const now = Date.now() / 1000;
        const diffHours = (now - lastTxTime) / 3600;
        return Math.max(0, Math.round(100 - (diffHours / 24) * 100));
    };

    const enterDemoMode = useCallback(() => {
        setIsDemoMode(true);
        setPetState('DORMANT');
        setEnergy(0);
        setLastActive(null); // Or set to a long time ago
        setError(null);
    }, []);

    const checkStatus = useCallback(async () => {
        if (isDemoMode) return;

        if (!publicKey) {
            setPetState('DISCONNECTED');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Get last transaction
            const signatures = await connection.getSignaturesForAddress(publicKey, { limit: 1 });
            
            if (signatures.length === 0) {
                // No transactions ever
                setPetState('DORMANT');
                setEnergy(0);
                setLastActive(null);
            } else {
                const lastTx = signatures[0];
                const blockTime = lastTx.blockTime; // Unix timestamp in seconds

                if (blockTime) {
                    setLastActive(blockTime);
                    const calculatedEnergy = calculateEnergy(blockTime);
                    setEnergy(calculatedEnergy);

                    if (calculatedEnergy > 0) {
                        setPetState('ACTIVE');
                    } else {
                        setPetState('DORMANT');
                    }
                } else {
                    // Fallback if blockTime is missing (rare)
                    setPetState('DORMANT');
                    setEnergy(0);
                }
            }
        } catch (err: unknown) {
            console.error("Error fetching status:", err);
            setError("Failed to fetch wallet activity.");
            setPetState('DORMANT'); // Default to dormant on error
        } finally {
            setLoading(false);
        }
    }, [publicKey, connection, isDemoMode]);

    // Initial check
    useEffect(() => {
        if (isDemoMode) return;

        if (publicKey) {
            setPetState('LOADING');
            checkStatus();
        } else {
            setPetState('DISCONNECTED');
        }
    }, [publicKey, checkStatus, isDemoMode]);

    const feed = async () => {
        if (isDemoMode) {
            setLoading(true);
            setPetState('LOADING'); // Show transaction pending animation
            
            // Simulate 2 second delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            setPetState('ACTIVE');
            setEnergy(100);
            setLastActive(Date.now() / 1000);
            setLoading(false);
            return;
        }

        if (!publicKey) return;

        try {
            setError(null);
            
            // Create a self-transfer transaction to prove activity
            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: publicKey,
                    toPubkey: publicKey,
                    lamports: 1000, // Tiny amount
                })
            );

            const signature = await sendTransaction(transaction, connection);
            
            await connection.confirmTransaction(signature, 'confirmed');
            
            // Refresh status immediately
            await checkStatus();
            
        } catch (err: unknown) {
            console.error("Feeding failed:", err);
            setError("Failed to feed the pet. Transaction cancelled or failed.");
            throw err;
        }
    };

    return {
        petState: loading ? 'LOADING' : petState,
        lastActive,
        energy,
        feed,
        refresh: checkStatus,
        error,
        isDemoMode,
        enterDemoMode
    };
};
