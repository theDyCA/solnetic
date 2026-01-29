import React from 'react';
import { motion } from 'framer-motion';
import { type PetState } from '../hooks/useSolneticState';

interface SolneticPetProps {
    state: PetState;
}

export const SolneticPet: React.FC<SolneticPetProps> = ({ state }) => {
    const isActive = state === 'ACTIVE';
    const isLoading = state === 'LOADING';
    const isDisconnected = state === 'DISCONNECTED';

    // Color logic
    const primaryColor = isActive ? '#00f3ff' : (isDisconnected ? '#333' : '#555');
    const glowColor = isActive ? 'rgba(0, 243, 255, 0.6)' : 'rgba(0, 0, 0, 0)';

    return (
        <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Glow Effect */}
            <motion.div
                className="absolute inset-0 rounded-full blur-3xl"
                animate={{
                    background: isActive 
                        ? [
                            `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                            `radial-gradient(circle, ${glowColor} 20%, transparent 70%)`
                          ]
                        : `radial-gradient(circle, rgba(0,0,0,0) 0%, transparent 70%)`
                }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />

            {/* The Beast SVG */}
            <svg viewBox="0 0 200 200" className="w-48 h-48 z-10 drop-shadow-2xl">
                {/* Core */}
                <motion.circle 
                    cx="100" cy="100" r="40" 
                    fill={isDisconnected ? "#222" : "#1a1a1a"}
                    stroke={primaryColor}
                    strokeWidth="4"
                    animate={{
                        scale: isActive ? [1, 1.05, 1] : 1
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Inner Ring */}
                <motion.circle 
                    cx="100" cy="100" r="60" 
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    animate={{
                        rotate: isActive ? 360 : 0,
                        opacity: isActive ? 1 : 0.3
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />

                {/* Outer Ring */}
                <motion.circle 
                    cx="100" cy="100" r="80" 
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth="1"
                    strokeDasharray="40 20"
                    animate={{
                        rotate: isActive ? -360 : 0,
                        opacity: isActive ? 0.8 : 0.2
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />

                {/* Eyes */}
                {!isDisconnected && (
                    <>
                        <motion.circle 
                            cx="85" cy="90" r={isActive ? 6 : 6} 
                            fill={primaryColor}
                            animate={{
                                scaleY: isActive ? [1, 0.1, 1] : 0.1 // Blink if active, closed if dormant
                            }}
                            transition={{ 
                                duration: isActive ? 3 : 0, 
                                repeat: Infinity, 
                                repeatDelay: 4 
                            }}
                        />
                        <motion.circle 
                            cx="115" cy="90" r={isActive ? 6 : 6} 
                            fill={primaryColor}
                            animate={{
                                scaleY: isActive ? [1, 0.1, 1] : 0.1
                            }}
                            transition={{ 
                                duration: isActive ? 3 : 0, 
                                repeat: Infinity, 
                                repeatDelay: 4 
                            }}
                        />
                    </>
                )}

                {/* Loading Indicator */}
                {isLoading && (
                    <circle cx="100" cy="100" r="20" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="10 10">
                        <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="1s" repeatCount="indefinite" />
                    </circle>
                )}
            </svg>
        </div>
    );
};
