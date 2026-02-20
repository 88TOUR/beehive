'use client';

import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import { motion } from 'framer-motion';
import { Zap, Shield, Users, TrendingUp } from '@/components/ui/Icons';

const icons = [Zap, Shield, Users, TrendingUp];

export default function Values() {
  return (
    <section id="values" className="bg-gray-50 py-24 sm:py-32 relative overflow-hidden text-black border-b border-gray-200">
      {/* Photographic Background with Frosted Glass Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/meeting.png"
          alt="Values Background"
          className="w-full h-full object-cover opacity-20 sepia-[.3]"
        />
        <div className="absolute inset-0 bg-yellow-100/30 backdrop-blur-[3px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50/90 via-gray-50/40 to-gray-50/60" />
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-24">
          <h2 className="text-sm font-black text-yellow-500 uppercase tracking-widest mb-3">Core Values</h2>
          <h3 className="text-3xl sm:text-4xl font-black text-black">
            {site.values.title}
          </h3>
          <p className="mt-6 text-lg text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            성공을 보장하는 화려한 말보다,
            <br className="hidden sm:block" />
            실제로 끝까지 해낼 수 있는 <span className="text-black font-bold border-b-2 border-yellow-400">단단한 구조</span>를 만듭니다.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative z-10">
            {site.values.items.map((v, idx) => {
              const Icon = icons[idx] || Zap;
              return (
                <motion.div
                  key={v.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Icon Node */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-full bg-white/70 backdrop-blur-md border-2 border-yellow-400 flex items-center justify-center relative z-10 transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-black shadow-md group-hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]">
                      <Icon size={32} className="text-yellow-600 group-hover:text-black transition-colors" />
                    </div>

                  </div>

                  {/* Title Box (Colored) */}
                  <div className="w-full bg-yellow-400 text-black py-5 px-6 rounded-xl relative z-10 mb-4 shadow-md">
                    <h4 className="text-xl font-black">{v.title}</h4>

                    {/* Triangle pointer down */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-400 rotate-45" />
                  </div>

                  {/* Description Box (Light) */}
                  <div className="w-full bg-white border border-gray-200 p-6 rounded-xl shadow-sm min-h-[140px] flex flex-col items-center justify-center text-center transition-colors hover:border-yellow-400">
                    <p className="text-sm text-gray-700 leading-relaxed font-bold break-keep">
                      {v.desc}
                    </p>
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