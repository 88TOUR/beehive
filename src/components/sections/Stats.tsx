'use client';

import { useRef } from 'react';
import Container from '@/components/ui/Container';
import { stats } from '@/content/site';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Stats() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const yGraph = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

    // Scroll-linked graph animations
    // Scroll-linked graph animations - Faster timing
    const drawProgress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const opacityProgress = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
    const pointProgress = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
    const arrowProgress = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
    const arrowOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);

    return (
        <section ref={sectionRef} className="bg-black py-24 relative overflow-hidden">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Title & Descriptions */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white whitespace-pre-line leading-tight mb-8 sm:mb-12"
                        >
                            {stats.title}
                        </motion.h2>

                        <div className="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-8 sm:gap-y-12">
                            {stats.items.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <div className="text-[10px] sm:text-sm font-medium text-white/50 mb-1 sm:mb-2">
                                        {item.label}
                                    </div>
                                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                        {item.value}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Graph Visual */}
                    <motion.div
                        style={{ y: yGraph }}
                        className="relative h-[300px] md:h-[400px] w-full flex items-end"
                    >
                        {/* Rising Trend Line SVG */}
                        <svg
                            viewBox="0 0 400 200"
                            className="w-full h-full text-yellow-500 overflow-visible"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Animated Path */}
                            <motion.path
                                d="M0,180 C50,170 80,150 120,160 C160,170 200,120 250,100 C300,80 350,50 400,0"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                                style={{ pathLength: drawProgress }}
                            />

                            {/* Fill Area */}
                            <motion.path
                                d="M0,180 C50,170 80,150 120,160 C160,170 200,120 250,100 C300,80 350,50 400,0 V200 H0 Z"
                                fill="url(#gradient)"
                                style={{ opacity: opacityProgress }}
                            />

                            {/* Points */}
                            {[
                                { cx: 0, cy: 180 },
                                { cx: 120, cy: 160 },
                                { cx: 250, cy: 100 },
                            ].map((point, i) => (
                                <motion.circle
                                    key={i}
                                    cx={point.cx}
                                    cy={point.cy}
                                    r="3"
                                    fill="white"
                                    style={{ scale: pointProgress }}
                                />
                            ))}

                            {/* Arrow Head at the end (400,0) - Aligned Chevron */}
                            <motion.path
                                d="M375,5 L400,0 L395,25"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ pathLength: arrowProgress, opacity: arrowOpacity }}
                            />
                        </svg>

                        <div className="absolute bottom-4 right-0 text-xs text-white/30">
                            * 2026 BEEHIVE 내부 데이터 기준
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
