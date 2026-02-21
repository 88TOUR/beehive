'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Container from '@/components/ui/Container';
import { smoothScroll } from '@/utils/scroll';

const honeycombPattern = [
  // Top right cluster
  { q: 1, r: -5, f: true }, { q: 2, r: -5, f: true }, { q: 3, r: -5, f: false },
  { q: 0, r: -4, f: true }, { q: 1, r: -4, f: false }, { q: 2, r: -4, f: true }, { q: 3, r: -4, f: true },
  { q: -1, r: -3, f: true }, { q: 0, r: -3, f: true }, { q: 1, r: -3, f: true }, { q: 2, r: -3, f: true },

  // Left side vertical drop
  { q: -2, r: -2, f: true }, { q: -1, r: -2, f: true }, { q: 0, r: -2, f: false }, { q: 1, r: -2, f: true },
  { q: -2, r: -1, f: false }, { q: -1, r: -1, f: true }, { q: 0, r: -1, f: true },
  { q: -3, r: 0, f: true }, { q: -2, r: 0, f: true }, { q: -1, r: 0, f: true }, { q: 0, r: 0, f: false },
  { q: -2, r: 1, f: true }, { q: -1, r: 1, f: true }, { q: 0, r: 1, f: true },

  // Bottom curl towards right (Connecting to the yellow stem)
  { q: -2, r: 2, f: false }, { q: -1, r: 2, f: true }, { q: 0, r: 2, f: true }, { q: 1, r: 2, f: true },
  { q: -1, r: 3, f: true }, { q: 0, r: 3, f: true }, { q: 1, r: 3, f: false }, { q: 2, r: 3, f: true },
  { q: 0, r: 4, f: true }, { q: 1, r: 4, f: true }, { q: 2, r: 4, f: true }, { q: 3, r: 4, f: false },
  { q: 1, r: 5, f: false }, { q: 2, r: 5, f: true }, { q: 3, r: 5, f: true }, { q: 4, r: 5, f: true },
  { q: 3, r: 6, f: false }, { q: 4, r: 6, f: true }, { q: 5, r: 6, f: true }, { q: 6, r: 6, f: true },
];

const Bee = ({ x, y, rotate, scale = 1 }: { x: number, y: number, rotate: number, scale?: number }) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale * 0.22})`}>
      {/* Antennae */}
      <path d="M -12,-35 Q -25,-65 -40,-50" fill="none" stroke="#1C1000" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-40" cy="-50" r="5" fill="#1C1000" />
      <path d="M 12,-35 Q 25,-65 40,-50" fill="none" stroke="#1C1000" strokeWidth="8" strokeLinecap="round" />
      <circle cx="40" cy="-50" r="5" fill="#1C1000" />

      {/* Stinger */}
      <path d="M -6,75 L 0,95 L 6,75 Z" fill="#1C1000" />

      {/* Wings */}
      <path d="M -25,0 C -75,-50 -110,20 -25,20 Z" fill="#FDB813" stroke="#1C1000" strokeWidth="10" strokeLinejoin="round" />
      <path d="M 25,0 C 75,-50 110,20 25,20 Z" fill="#FDB813" stroke="#1C1000" strokeWidth="10" strokeLinejoin="round" />

      {/* Abdomen (Shortened and wider feel) */}
      <path d="M -30,5 L -30,25 C -30,50 -15,70 0,70 C 15,70 30,60 30,25 L 30,5 Z" fill="#FDB813" stroke="#1C1000" strokeWidth="10" strokeLinejoin="round" />

      {/* Stripes */}
      <path d="M -29,30 Q 0,45 29,30" fill="none" stroke="#1C1000" strokeWidth="10" strokeLinecap="round" />
      <path d="M -23,55 Q 0,60 23,55" fill="none" stroke="#1C1000" strokeWidth="10" strokeLinecap="round" />

      {/* Thorax */}
      <ellipse cx="0" cy="0" rx="35" ry="14" fill="#FDB813" stroke="#1C1000" strokeWidth="10" />

      {/* Head */}
      <circle cx="0" cy="-24" r="16" fill="#FDB813" stroke="#1C1000" strokeWidth="10" />
    </g>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // For parallax if needed
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yRight = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] lg:h-screen bg-white text-[#1C1000] overflow-hidden pt-24 lg:pt-32 border-b border-gray-200">
      {/* Yellow Block Background spanning left and bottom */}
      <div className="absolute top-[60%] lg:top-[63%] xl:top-[65%] bottom-0 left-0 w-[60%] lg:w-[48%] bg-[#FDB813] z-0" />



      <Container className="relative z-10 h-full flex flex-col lg:flex-row max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* LEFT COLUMN: Socials + Huge Typography */}
        <div className="w-full lg:w-[60%] flex relative h-full">

          {/* Social Icons & Scroll Down (Far Left Column) */}
          <div className="hidden lg:flex flex-col justify-between items-center pr-10 border-r border-[#1c1000]/10 py-12 mr-10 relative">
            <div className="flex flex-col gap-8 text-[#1c1000]/60">
              <span className="block w-4 h-4 rounded-full bg-[#1c1000]/20 hover:bg-[#1c1000] transition-colors cursor-pointer" />
              <span className="block w-4 h-4 rounded-full bg-[#1c1000]/20 hover:bg-[#1c1000] transition-colors cursor-pointer" />
              <span className="block w-4 h-4 rounded-full bg-[#1c1000]/20 hover:bg-[#1c1000] transition-colors cursor-pointer" />
              <span className="block w-4 h-4 rounded-full bg-[#1c1000]/20 hover:bg-[#1c1000] transition-colors cursor-pointer" />
            </div>

            <div className="[writing-mode:vertical-lr] flex items-center transform rotate-180 text-[10px] uppercase tracking-[0.3em] font-bold text-[#1c1000]">
              <span className="w-px h-12 bg-[#1c1000]/30 mb-4 inline-block" />
              Scroll Down
            </div>
          </div>

          {/* Main Huge Typography */}
          <motion.div
            style={{ y: yText }}
            className="flex-1 flex flex-col justify-center pt-12 pb-24 lg:py-0 relative z-10"
          >
            <h1 className="text-[60px] sm:text-[80px] lg:text-[110px] xl:text-[120px] font-black leading-[1.0] lg:leading-[1.1] tracking-[-0.05em] mix-blend-multiply mt-10 lg:mt-28">
              좋은<br />
              아이디어가<br />
              멈추지<br />
              않도록
            </h1>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: CTA + Subtitles */}
        <motion.div
          style={{ y: yRight }}
          className="w-full lg:w-[40%] flex flex-col justify-between py-12 lg:py-20 lg:pl-16 relative z-10"
        >
          {/* Top CTA area (Watch Trailer style) */}
          <div className="flex items-center gap-4 sm:gap-6 self-start lg:self-end h-auto relative lg:mr-[10%] xl:mr-[15%]">
            <div className="text-left lg:text-right relative z-20">
              <p className="text-sm lg:text-lg font-bold text-[#1c1000]/60 mb-0 lg:mb-1">Explore</p>
              <h3 className="text-4xl lg:text-[56px] tracking-tight font-black text-[#1C1000]">BEEHIVE</h3>
            </div>

            {/* Dark Hexagon Symbol & Attached Yellow Block */}
            <div className="relative group cursor-pointer" onClick={() => smoothScroll('works')}>
              {/* Connected Yellow Block */}
              <div className="absolute right-0 lg:-right-4 top-[50%] w-10 lg:w-16 h-40 lg:h-56 bg-[#FDB813] z-0 flex items-center justify-center pt-10 lg:pt-14 transition-all duration-300 group-hover:translate-y-2 group-hover:bg-yellow-400 border border-[#FDB813]">
                <span className="[writing-mode:vertical-rl] text-[12px] lg:text-[15px] font-black uppercase tracking-[0.2em] text-[#1C1000]">
                  BEEHIVE
                </span>
              </div>

              {/* Honeycomb Cluster Pattern */}
              <div className="absolute right-[40px] lg:right-[60px] top-1/2 -translate-y-[45%] z-10 w-56 h-56 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px] text-[#FFD15B] pointer-events-none drop-shadow-[0_10px_20px_rgba(253,184,19,0.2)] mix-blend-multiply">
                <svg viewBox="-60 -90 220 220" className="w-full h-full drop-shadow-md pointer-events-none">
                  <defs>
                    <polygon id="hex-solid" points="0,-10 8.66,-5 8.66,5 0,10 -8.66,5 -8.66,-5" fill="currentColor" />
                    <polygon id="hex-outline" points="0,-8 6.93,-4 6.93,4 0,8 -6.93,4 -6.93,-4" fill="none" stroke="currentColor" strokeWidth="2" />
                  </defs>

                  <g>
                    {honeycombPattern.map((hex, i) => {
                      // pointy-topped hex coordinates
                      const x = 10 * Math.sqrt(3) * (hex.q + hex.r / 2);
                      const y = 10 * 1.5 * hex.r;
                      return <use key={i} href={hex.f ? "#hex-solid" : "#hex-outline"} x={x} y={y} />;
                    })}
                  </g>

                  {/* Decorative Bees */}
                  <Bee x={45} y={-80} rotate={10} scale={0.8} />
                  <Bee x={90} y={75} rotate={-15} scale={1.0} />
                  <Bee x={-50} y={15} rotate={-45} scale={0.6} />
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom Content Area */}
          <div className="mt-24 lg:mt-auto relative z-10 w-full max-w-sm ml-0 lg:ml-auto right-0">
            <p className="text-[14px] lg:text-[16px] font-bold text-[#1c1000]/70 leading-[1.8] break-keep">
              시장 검증에서 제품화, 그리고 시장 확장까지.<br />
              우리는 성장을 함께 만드는 비즈니스 파트너입니다.
            </p>

            <div className="mt-8">
              <button
                onClick={() => smoothScroll('contact')}
                className="group relative inline-flex items-center gap-4 px-8 py-4 rounded-full border border-[#1c1000]/20 hover:border-[#1c1000] transition-colors"
              >
                <span className="text-sm font-bold text-[#1c1000]">프로젝트 문의</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Subtle text on far right bottom like screenshot */}
          <div className="hidden xl:flex absolute right-[-50px] bottom-16 [writing-mode:vertical-lr] rotate-180 items-center gap-4">
            <span className="text-[10px] font-bold text-[#1c1000]/40 uppercase tracking-widest">
              Business Partner
            </span>
            <div className="w-6 h-6 rounded-full bg-[#FDB813]/20 flex items-center justify-center text-[10px]">
              🐝
            </div>
          </div>
        </motion.div>

      </Container>
    </section >
  );
}