'use client';

import { motion } from 'framer-motion';

interface HoneyDripProps {
    className?: string;
}

export default function HoneyDrip({ className = '' }: HoneyDripProps) {
    return (
        <div className={`pointer-events-none overflow-hidden ${className}`}>
            <motion.svg
                viewBox="0 0 1440 320"
                className="w-full h-auto drop-shadow-xl"
                preserveAspectRatio="none"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <defs>
                    <linearGradient id="honeyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#F59E0B" /> {/* warmer amber */}
                        <stop offset="100%" stopColor="#B45309" /> {/* dark rich honey */}
                    </linearGradient>
                    <filter id="honeyGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Main Drip Shape - Viscous & Flowing */}
                <motion.path
                    fill="url(#honeyGradient)"
                    d="M0,0 C120,0 80,120 180,120 S300,60 420,60 S540,180 660,180 S780,40 900,40 S1140,160 1260,160 S1440,80 1440,80 L1440,0 Z"
                    animate={{
                        d: [
                            "M0,0 C120,0 80,120 180,120 S300,60 420,60 S540,180 660,180 S780,40 900,40 S1140,160 1260,160 S1440,80 1440,80 L1440,0 Z",
                            "M0,0 C120,0 80,160 180,160 S300,80 420,80 S540,240 660,240 S780,60 900,60 S1140,200 1260,200 S1440,100 1440,100 L1440,0 Z",
                            "M0,0 C120,0 80,120 180,120 S300,60 420,60 S540,180 660,180 S780,40 900,40 S1140,160 1260,160 S1440,80 1440,80 L1440,0 Z"
                        ]
                    }}
                    transition={{
                        duration: 6,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "mirror"
                    }}
                />

                {/* Highlight Layer - Glossy Reflection */}
                <motion.path
                    fill="rgba(255,255,255,0.3)"
                    d="M0,0 C120,0 90,110 170,110 S290,50 410,50 S530,170 650,170 S770,30 890,30 S1130,150 1250,150 S1440,70 1440,70 L1440,0 Z"
                    animate={{
                        d: [
                            "M0,0 C120,0 90,110 170,110 S290,50 410,50 S530,170 650,170 S770,30 890,30 S1130,150 1250,150 S1440,70 1440,70 L1440,0 Z",
                            "M0,0 C120,0 90,150 170,150 S290,70 410,70 S530,230 650,230 S770,50 890,50 S1130,190 1250,190 S1440,90 1440,90 L1440,0 Z",
                            "M0,0 C120,0 90,110 170,110 S290,50 410,50 S530,170 650,170 S770,30 890,30 S1130,150 1250,150 S1440,70 1440,70 L1440,0 Z"
                        ]
                    }}
                    transition={{
                        duration: 6,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "mirror",
                        delay: 0.1
                    }}
                />
            </motion.svg>
        </div>
    );
}
