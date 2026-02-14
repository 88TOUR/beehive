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
    <section ref={containerRef} className="relative h-[200vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Decorative background elements */}
        <motion.div style={{ y: yBg }} className="absolute inset-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-yellow-400/10 blur-3xl" />
          <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-yellow-400/5 blur-3xl" />
        </motion.div>

        <Container className="relative z-10 py-0">
          <motion.div
            style={{ opacity, scale, y: yLogo }}
            className="flex flex-col items-center text-center origin-center"
          >


            {/* Large BeeHive Logo/Wordmark */}
            <div className="mt-4 sm:mt-8 mb-4 w-full max-w-4xl mx-auto flex items-center justify-center px-4">
              <div className="w-full h-32 sm:h-56 lg:h-64 relative">
                <BeeHiveLogo className="w-full h-full" />
              </div>
            </div>

            {/* Headline & Subheadline & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-6 sm:mt-8 px-4"
            >
              <h1 className="text-[18px] sm:text-[24px] font-light italic text-white mb-4 sm:mb-6 tracking-wide leading-relaxed font-serif">
                {site.hero.headline}
              </h1>

              <p className="mb-8 sm:mb-12 max-w-2xl mx-auto text-[13px] sm:text-[15px] text-white/70 font-light leading-relaxed">
                {site.hero.subheadline}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-6 justify-center items-center pointer-events-auto">
                <button
                  onClick={() => smoothScroll('works')}
                  className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-8 py-4 text-sm sm:text-base font-bold text-black shadow-lg shadow-yellow-400/20 transition-all hover:scale-105 hover:bg-yellow-300 hover:shadow-xl hover:shadow-yellow-400/30 active:scale-95 cursor-pointer"
                >
                  {site.hero.ctaPrimary.label}
                </button>
                <button
                  onClick={() => smoothScroll('contact', true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 py-4 px-8 text-sm sm:text-base font-bold text-yellow-400 backdrop-blur-sm transition-all hover:border-yellow-400 hover:bg-yellow-400/10 active:scale-95 cursor-pointer"
                >
                  {site.hero.ctaSecondary.label}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}