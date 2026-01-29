import { useState, useEffect } from 'react';
import { useSolneticState } from './hooks/useSolneticState';
import { SolneticPet } from './components/SolneticPet';
import { MarketReward } from './components/MarketReward';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Activity, Battery, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const { petState, lastActive, energy, feed, error, isDemoMode, enterDemoMode } = useSolneticState();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimeAgo = (timestamp: number | null) => {
    if (!timestamp) return 'Never';
    const seconds = Math.floor(now / 1000 - timestamp);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-cyber-black text-white flex flex-col items-center p-4">
      
      {/* Header */}
      <header className="w-full max-w-4xl flex justify-between items-center py-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-neon-blue rounded-full shadow-[0_0_10px_#00f3ff]" />
          <h1 className="font-bold text-xl tracking-wider">SOLNETIC</h1>
          {isDemoMode && (
              <span className="ml-2 px-2 py-0.5 rounded text-xs font-mono bg-yellow-500/20 text-yellow-500 border border-yellow-500/50">
                  DEMO MODE
              </span>
          )}
        </div>
        <WalletMultiButton />
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-lg flex flex-col items-center justify-center gap-8 mt-4">
        
        {/* Status Indicators */}
        <div className="flex gap-8 w-full justify-center">
            <div className="flex flex-col items-center">
                <span className="text-gray-500 text-xs font-mono mb-1">STATUS</span>
                <div className={`flex items-center gap-2 font-bold ${petState === 'ACTIVE' ? 'text-neon-green' : 'text-gray-400'}`}>
                    <Activity className="w-4 h-4" />
                    <span>{petState}</span>
                </div>
            </div>
            
            <div className="flex flex-col items-center">
                <span className="text-gray-500 text-xs font-mono mb-1">LAST SEEN</span>
                <div className="font-mono font-bold text-white">
                    {formatTimeAgo(lastActive)}
                </div>
            </div>
        </div>

        {/* The Pet */}
        <div className="relative">
            <SolneticPet state={petState} />
            
            {/* Energy Bar Overlay */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-neon-blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${energy}%` }}
                    transition={{ duration: 1 }}
                />
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-neon-blue flex items-center gap-1">
                <Battery className="w-3 h-3" />
                {energy}%
            </div>
        </div>

        {/* Action Area */}
        <div className="flex flex-col items-center gap-4 w-full">
            {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs bg-red-900/20 px-3 py-2 rounded border border-red-900">
                    <AlertCircle className="w-3 h-3" />
                    {error}
                </div>
            )}

            {petState !== 'DISCONNECTED' && (
                <button 
                    onClick={feed}
                    disabled={petState === 'LOADING'}
                    className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full border border-neon-blue text-neon-blue hover:text-black transition-all duration-300"
                >
                    <div className="absolute inset-0 w-0 bg-neon-blue transition-all duration-[250ms] ease-out group-hover:w-full opacity-100" />
                    <div className="relative flex items-center gap-2 font-bold tracking-widest">
                        <Zap className="w-4 h-4 fill-current" />
                        FEED {isDemoMode ? '(DEMO)' : '(0.000001 SOL)'}
                    </div>
                </button>
            )}

            {petState === 'DISCONNECTED' && (
                <div className="flex flex-col items-center gap-3">
                    <p className="text-gray-500 text-sm font-mono animate-pulse">Connect wallet to synchronize</p>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-600 text-xs">or</span>
                        <button 
                            onClick={enterDemoMode}
                            className="text-xs text-gray-400 hover:text-neon-blue underline decoration-dotted underline-offset-4 transition-colors font-mono"
                        >
                            Enter Demo Mode
                        </button>
                    </div>
                </div>
            )}
        </div>

        {/* Reward */}
        <MarketReward locked={petState !== 'ACTIVE'} />

      </main>

      <footer className="w-full text-center py-6 text-gray-700 text-xs font-mono">
        SOLNETIC PROTOCOL © 2026 // DEVNET ONLY
      </footer>
    </div>
  );
}

export default App;
