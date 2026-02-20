'use client';

import { motion } from 'framer-motion';

export default function VisionBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none bg-gray-50">
            {/* Top Fade Mask */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-gray-50 via-transparent to-transparent h-64" />

            {/* Hexagonal Grid Pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern
                        id="hexagons"
                        width="100"
                        height="173.2"
                        patternUnits="userSpaceOnUse"
                        patternTransform="scale(0.8) rotate(0)"
                    >
                        <path
                            d="M50 0 L100 28.85 L100 86.6 L50 115.45 L0 86.6 L0 28.85 Z"
                            fill="none"
                            stroke="#d4af37"
                            strokeWidth="0.5"
                        />
                        <path
                            d="M50 173.2 L100 144.35 L100 86.6 L50 115.45 L0 144.35 L0 173.2 Z"
                            fill="none"
                            stroke="#d4af37"
                            strokeWidth="0.5"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hexagons)" />
            </svg>

            {/* Animated Light Rays / Glows */}
            <motion.div
                animate={{
                    x: [-100, 100],
                    y: [-50, 50],
                    opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute top-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.2)_0%,transparent_70%)] rounded-full blur-[120px]"
            />

            <motion.div
                animate={{
                    x: [100, -100],
                    y: [50, -50],
                    opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.15)_0%,transparent_70%)] rounded-full blur-[100px]"
            />

            {/* Floating Metallic Highlights */}
            <motion.div
                animate={{
                    backgroundPosition: ["0% 0%", "200% 200%"],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,rgba(212,175,55,0.08)_50%,transparent_55%)] bg-[length:200%_200%] pointer-events-none"
            />
        </div>
    );
}
