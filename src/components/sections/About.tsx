'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import HoneyDrip from '@/components/ui/HoneyDrip';
import VisionBackground from '@/components/ui/VisionBackground';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};

export default function About() {
  return (
    <section id="about" className="relative bg-black pt-24 sm:pt-32 overflow-hidden">
      {/* Honey Drip Decoration */}
      <HoneyDrip className="absolute top-0 right-0 w-[500px] sm:w-[600px] md:w-[800px] z-20 opacity-90" />

      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col gap-24 sm:gap-40">

          {/* 1. Introduction */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={stagger}
            className="grid gap-8 lg:grid-cols-2 lg:gap-20 items-start"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-4 block">
                Introduction
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight">
                경험 중심<br />크라우드펀딩 플랫폼<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
                  BEEHIVE
                </span>입니다.
              </h2>
            </motion.div>
            <motion.div variants={fadeInUp} className="lg:pt-8">
              <p className="text-xl sm:text-2xl text-white/80 leading-relaxed font-light">
                {site.about.intro}
              </p>
            </motion.div>
          </motion.div>

          {/* 2. Brand Story (Refined Editorial Layout) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={stagger}
            className="grid gap-12 lg:grid-cols-2 lg:gap-24 border-t border-white/10 pt-24 sm:pt-32"
          >
            {/* Left: Sticky Visual & Insight */}
            <div className="lg:sticky lg:top-32 space-y-8 h-fit">
              <motion.div variants={fadeInUp} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                  <Image
                    src="/images/meeting.png"
                    alt="BeeHive Team Meeting Discussion"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400 backdrop-blur-md mb-3">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                      </span>
                      Insight
                    </span>
                    <p className="text-lg font-medium text-white/90 leading-snug">
                      "아이디어를 현실로 만드는 과정은 혼자가 아닌 함께할 때 완성됩니다."
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Element - Make It Real */}
              <motion.div
                variants={fadeInUp}
                className="hidden lg:block relative p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl" />
                <h4 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">Our Mission</h4>
                <div className="text-2xl font-bold text-white leading-tight">
                  From <span className="text-white/40 line-through decoration-yellow-500/50">Abstract</span> Idea<br />
                  To <span className="text-yellow-400">Concrete</span> Reality.
                </div>
              </motion.div>
            </div>

            {/* Right: Narrative Content */}
            <div className="space-y-16">
              <motion.div variants={fadeInUp}>
                <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-4 block">
                  Brand Story
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-6">
                  현실적인 문제에서<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">출발했습니다.</span>
                </h2>
                <p className="text-xl text-white/60 leading-relaxed font-light">
                  좋은 아이디어가 있어도 시작이 어렵거나, 혼자서는 끝까지 운영하기 힘든 경우가 많습니다. BEEHIVE는 이런 현실적인 문제에 주목했습니다.
                </p>
              </motion.div>

              {/* Problems List - Staggered Cards */}
              <div className="space-y-6">
                {site.about.problems.map((prob, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    whileHover={{ x: 10 }}
                    className="group relative flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-yellow-500/30"
                  >
                    <span className="flex-none flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500 text-lg font-bold border border-yellow-500/20 group-hover:bg-yellow-500 group-hover:text-black transition-colors duration-300">
                      {idx + 1}
                    </span>
                    <p className="text-lg font-medium text-white/90 group-hover:text-white transition-colors">
                      {prob}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Solution Block - Highlight */}
              <motion.div
                variants={fadeInUp}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20"
              >
                <h3 className="text-xl font-bold text-white mb-4">
                  우리가 하는 일은 단순합니다.
                </h3>
                <p className="text-lg text-white/80 leading-relaxed">
                  아이디어를 혼자서 하지 않게 만드는 것! BEEHIVE는 펀딩·콘텐츠·커뮤니티를 하나의 흐름으로 묶어 초보자도 실제로 실행 가능한 구조를 제공합니다.
                </p>
                <div className="mt-6 pt-6 border-t border-white/10 text-white/60 text-sm">
                  덕분에 참여자는 “올려보고 끝”이 아니라 해보고, 배우고, 다음을 준비할 수 있습니다.
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </Container>

      {/* 3. Brand Vision - Full Width with Premium Background */}
      <div className="relative mt-24 sm:mt-40 py-24 sm:py-32 overflow-hidden">
        <VisionBackground />

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={stagger}
            className="grid gap-8 lg:grid-cols-2 lg:gap-20 items-start"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-4 block">
                Brand Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight whitespace-pre-line">
                {site.about.vision.description.split('.')[0]}.
              </h2>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-xl text-white/80 leading-relaxed mb-10 font-light">
                {site.about.vision.description}
              </p>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-md">
                <div className="text-xs text-yellow-500 font-bold mb-4 uppercase tracking-widest">
                  Core Values
                </div>
                <div className="flex flex-wrap gap-3">
                  {site.about.vision.keyword.split('·').map((k) => (
                    <span
                      key={k}
                      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-yellow-400 hover:text-black hover:border-yellow-400 hover:scale-105 cursor-default"
                    >
                      #{k.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}