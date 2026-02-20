'use client';

import { useRef } from 'react';
import Container from '@/components/ui/Container';
import { stats } from '@/content/site';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Stats() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Drawing progress synced with sticky scroll
    const drawProgress = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);
    const opacityProgress = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
    const pointProgress = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
    const arrowProgress = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);
    const arrowOpacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);

    return (
        <div ref={sectionRef} className="relative h-[200vh]">
            <section className="sticky top-0 h-screen flex items-center bg-gray-50 border-b border-gray-200 overflow-hidden">
                {/* Photographic Background with Frosted Overlays */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <img
                        src="/images/banner-1.jpg"
                        alt="Stats Background"
                        className="w-full h-full object-cover opacity-15 sepia-[.3]"
                    />
                    <div className="absolute inset-0 bg-yellow-100/40 backdrop-blur-[3px]" />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-50 via-gray-50/70 to-gray-50/90" />
                </div>

                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Title & Descriptions */}
                        <div className="relative z-10">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl sm:text-4xl md:text-5xl font-black text-black whitespace-pre-line leading-tight mb-8 sm:mb-12"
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
                                        <div className="text-[10px] sm:text-sm font-bold text-gray-500 mb-1 sm:mb-2 uppercase tracking-wide">
                                            {item.label}
                                        </div>
                                        <div className="text-2xl sm:text-3xl md:text-4xl font-black text-black">
                                            {item.value}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Graph Visual */}
                        <div className="relative h-[300px] md:h-[400px] w-full flex items-end">
                            {/* Rising Trend Line SVG */}
                            <svg
                                viewBox="0 0 400 200"
                                className="w-full h-full text-yellow-500 overflow-visible drop-shadow-lg"
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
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
                                        r="4"
                                        fill="white"
                                        stroke="currentColor"
                                        strokeWidth="2"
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

                            <div className="absolute bottom-4 right-0 text-xs font-bold text-gray-400">
                                * 2025 BEEHIVE 내부 데이터 기준
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
