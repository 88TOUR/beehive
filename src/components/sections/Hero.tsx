'use client';

import { useRef, useState, useEffect } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import { smoothScroll } from '@/utils/scroll';

import BeeHiveLogo from '@/components/ui/BeeHiveLogo';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFrozen, setIsFrozen] = useState(false);

  useEffect(() => {
    const disable = () => setIsFrozen(true);
    const enable = () => setIsFrozen(false);
    window.addEventListener('PARALLAX_DISABLE', disable);
    window.addEventListener('PARALLAX_ENABLE', enable);
    return () => {
      window.removeEventListener('PARALLAX_DISABLE', disable);
      window.removeEventListener('PARALLAX_ENABLE', enable);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects - bypassed when frozen
  const yBg = useTransform(scrollYProgress, [0, 1], isFrozen ? ["0%", "0%"] : ["0%", "50%"]);
  const yLogo = useTransform(scrollYProgress, [0, 1], isFrozen ? ["0%", "0%"] : ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-gray-50 text-black">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Photographic Background with Frosted Glass Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/beehive_team_discussion.png"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gray-50/70 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-gray-50/80 to-gray-50" />
        </div>

        {/* Decorative Hexagon (Honeycomb) Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='69.28203230275509' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 17.32050807568877L20 28.867513459481287L0 17.32050807568877L0 -5.773502691896257L20 -17.32050807568877L40 -5.773502691896257L40 17.32050807568877ZM40 51.96152422706632L20 63.50852961085883L0 51.96152422706632L0 28.867513459481287L20 17.32050807568877L40 28.867513459481287L40 51.96152422706632ZM60 34.64101615137754L40 46.18802153517006L20 34.64101615137754L20 11.547005383792518L40 0L60 11.547005383792518L60 34.64101615137754ZM20 34.64101615137754L0 46.18802153517006L-20 34.64101615137754L-20 11.547005383792518L0 0L20 11.547005383792518L20 34.64101615137754Z' fill='none' stroke='%23d97706' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: `80px 138.56px`
          }}
        />
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-yellow-400 opacity-20 blur-[100px]" />

        <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-yellow-200 opacity-60 blur-3xl" />
        </motion.div>

        <Container className="relative z-10 py-0 flex flex-col items-center justify-center h-full pt-20">
          <motion.div
            style={{ opacity, scale, y: yLogo }}
            className="flex flex-col items-center text-center origin-center w-full max-w-5xl px-4"
          >
            {/* The Floating Honey Hexagon (Animated & Glowing) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[65%] md:-translate-y-[80%] w-64 h-64 md:w-96 md:h-96 z-[-1] pointer-events-none flex items-center justify-center">
              {/* Outer Glowing Hexagon */}
              <motion.div
                animate={{
                  scale: [1, 1.02, 1],
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 opacity-70 blur-[8px]"
                style={{ clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)" }}
              />
              {/* Inner Bright Core Hexagon */}
              <motion.div
                animate={{
                  scale: [0.98, 1.02, 0.98],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-4 bg-gradient-to-tr from-white via-yellow-100 to-yellow-300 opacity-90"
                style={{ clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)" }}
              />
              {/* Inner Decorative Outline */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-6 border-[1px] border-white/50"
                style={{ clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)" }}
              />
            </div>

            {/* Main Headline (Centered, Bold, Highlighted Keyword) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="z-10 w-full"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black leading-[1.3] md:leading-[1.3] tracking-tight break-keep">
                사랑받는 IT 비즈니스를 향한 첫 스텝,<br />
                <span className="text-yellow-600">BEEHIVE</span> 입니다.
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-8 sm:mt-10 max-w-2xl mx-auto z-10"
            >
              <p className="text-[14px] md:text-[16px] text-gray-700 font-bold leading-relaxed break-keep">
                시장검증, 프로덕트 개발, 마케팅까지 모두 내재화된 인력으로,<br className="hidden md:block" />
                단순한 플랫폼이 아닌 비즈니스 파트너로 함께합니다.
              </p>
            </motion.div>

            {/* Central CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 sm:mt-14 z-10 pointer-events-auto"
            >
              <button
                onClick={() => smoothScroll('works')}
                className="group inline-flex items-center justify-center rounded-full bg-white px-8 md:px-12 py-4 md:py-5 text-[15px] md:text-[17px] font-black text-black shadow-xl shadow-yellow-500/10 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20 active:scale-95 cursor-pointer border border-yellow-100"
              >
                프로젝트 문의
              </button>
            </motion.div>
          </motion.div>

          {/* Scroll Down Arrow Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer pointer-events-auto text-yellow-600 hover:text-black transition-colors"
            onClick={() => smoothScroll('works')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}