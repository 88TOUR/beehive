'use client';

import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Target, Search, Users } from '@/components/ui/Icons';
import { useRef } from 'react';

const icons = [Target, Search, Users];

export default function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} id="services" className="bg-black relative">
      <Container className="py-24 sm:py-32">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">

          {/* Left Column: Sticky Title */}
          <div className="lg:w-1/3">
            <div className="sticky top-32 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="h-px w-8 bg-yellow-500" />
                <span className="text-yellow-500 font-bold tracking-wider text-sm uppercase">Services</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black text-white leading-tight"
              >
                {site.services.title}
                <span className="text-yellow-500">.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/50 leading-relaxed whitespace-pre-line"
              >
                {site.services.description}
              </motion.p>


            </div>
          </div>

          {/* Right Column: Scrollable Cards */}
          <div className="lg:w-2/3 space-y-8">
            {site.services.items.map((item, idx) => {
              const Icon = icons[idx] || Target;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative p-8 md:p-10 rounded-3xl bg-zinc-900/50 border border-white/10 hover:border-yellow-500/30 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2 group-hover:bg-yellow-500/10 transition-colors" />

                  <div className="relative z-10 flex flex-col md:flex-row gap-8">
                    {/* Icon Box */}
                    <div className="shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:text-yellow-500 group-hover:bg-yellow-500/10 group-hover:border-yellow-500/20 transition-all duration-300">
                        <Icon size={32} strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                        {item.title}
                      </h3>

                      <ul className="space-y-3">
                        {item.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/60 group-hover:text-white/80 transition-colors">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-yellow-500/50 group-hover:bg-yellow-500 transition-colors" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
}