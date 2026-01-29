import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Lock } from 'lucide-react';

export const MarketReward: React.FC<{ locked: boolean }> = ({ locked }) => {
    if (locked) {
        return (
            <div className="w-full max-w-md p-6 rounded-xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm flex flex-col items-center justify-center text-gray-500 gap-4 mt-8">
                <Lock className="w-8 h-8" />
                <p className="font-mono text-sm">MARKET INSIGHT LOCKED</p>
                <p className="text-xs opacity-50">Wake up Solnetic to reveal.</p>
            </div>
        );
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md p-6 rounded-xl border border-neon-blue/30 bg-gray-900/80 backdrop-blur-sm mt-8 relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-pink" />
            
            <div className="flex items-center gap-2 mb-4 text-neon-blue">
                <TrendingUp className="w-5 h-5" />
                <h3 className="font-bold font-mono">ALPHA LEAK</h3>
            </div>
            
            <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-400">Trend:</span>
                    <span className="text-green-400">BULLISH DIVERGENCE</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-400">Sector:</span>
                    <span className="text-white">AI Agents</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-400">Top Pick:</span>
                    <span className="text-neon-pink">SOLNETIC</span>
                </div>
                <p className="pt-2 text-xs text-gray-500 italic border-t border-gray-800 mt-2">
                    "Activity breeds opportunity. Stay active, anon."
                </p>
            </div>
        </motion.div>
    );
};
