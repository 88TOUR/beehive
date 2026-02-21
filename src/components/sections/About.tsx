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
    <section id="about" className="relative bg-white pt-24 sm:pt-32 overflow-hidden text-black">
      {/* Honey Drip Decoration */}
      <HoneyDrip className="absolute top-0 right-0 w-[500px] sm:w-[600px] md:w-[800px] z-20 opacity-90" />

      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      {/* ─────────────────────────────────────────────
          1. INTRODUCTION — Two-column text on black
      ───────────────────────────────────────────── */}
      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid gap-8 lg:grid-cols-2 lg:gap-20 items-start pb-24 sm:pb-32"
        >
          <motion.div variants={fadeInUp}>
            <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              Introduction
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-black leading-tight tracking-tight">
              경험 중심<br />크라우드펀딩 플랫폼<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-400">
                BEEHIVE
              </span>입니다.
            </h2>
          </motion.div>
          <motion.div variants={fadeInUp} className="lg:pt-8">
            <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed font-bold break-keep">
              {site.about.intro}
            </p>
          </motion.div>
        </motion.div>
      </Container>

      {/* ─────────────────────────────────────────────
          2. BRAND STORY — Collage banner + content
      ───────────────────────────────────────────── */}

      {/* "BRAND STORY" centered label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center pb-8"
      >
        <span className="text-yellow-400 font-bold uppercase tracking-[0.3em] text-xs">
          Brand Story
        </span>
      </motion.div>

      {/* Full-width collage banner with overlaid heading */}
      <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] overflow-hidden">
        <Image
          src="/images/beehive_team_discussion.png"
          alt="BEEHIVE Brand Collage"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        {/* Overlaid heading */}
        <div className="absolute inset-0 flex items-end">
          <Container className="pb-8 sm:pb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
            >
              현실적인 문제에서 출발했습니다.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl font-light"
            >
              좋은 아이디어가 있어도 시작이 어렵거나, 혼자서는 끝까지 운영하기 힘든 경우가 많습니다. <br /> BEEHIVE는 이런 현실적인 문제에 주목했습니다.
            </motion.p>
          </Container>
        </div>
      </div>

      {/* Problems row and Mission Section sharing the same warm background */}
      <div className="bg-[#FDF9EA]">
        {/* 1. Problems row (cards) */}
        <Container className="py-10 sm:py-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid gap-4 sm:grid-cols-3"
          >
            {site.about.problems.map((prob, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 shadow-sm transition-all hover:shadow-md hover:border-yellow-400 cursor-default"
              >
                <span className="flex-none flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-600 text-sm font-bold border border-yellow-400/30 group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-black transition-colors break-keep">
                  {prob}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Container>

        {/* 2. Centered downward arrow connector */}
        <div className="flex justify-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <svg width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="arrowGrad" x1="80" y1="0" x2="80" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EAB308" stopOpacity="0" />
                  <stop offset="40%" stopColor="#EAB308" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FACC15" stopOpacity="1" />
                </linearGradient>
                <filter id="arrowGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="10" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Wide solid triangular arrow body */}
              <path
                d="M65 0 L95 0 L95 60 L140 60 L80 115 L20 60 L65 60 Z"
                fill="url(#arrowGrad)"
                filter="url(#arrowGlow)"
              />
            </svg>
            {/* Glow underneath */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-yellow-400/40 rounded-full blur-xl" />
          </motion.div>
        </div>

        {/* 3. Meeting image + Mission & Solution side-by-side */}
        <Container className="pb-24 sm:pb-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={stagger}
            className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start"
          >
            {/* Left: Meeting image */}
            <motion.div variants={fadeInUp} className="relative group">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                <Image
                  src="/images/meeting.png"
                  alt="BeeHive Team Meeting"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* Right: Mission + Solution stacked */}
            <div className="space-y-6">
              {/* Mission Block — plain text, no card */}
              <motion.div
                variants={fadeInUp}
                className="relative py-2"
              >
                <h4 className="text-sm font-black text-yellow-500 uppercase tracking-widest mb-3">Our Mission</h4>
                <div className="text-xl sm:text-2xl font-black text-black leading-tight">
                  From <span className="text-gray-400 line-through decoration-yellow-500/50">Abstract</span> Idea<br />
                  To <span className="text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded-lg border border-yellow-200">Concrete</span> Reality.
                </div>
              </motion.div>

              {/* Solution Block with keyword pills */}
              <motion.div
                variants={fadeInUp}
                className="relative p-6 sm:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <h3 className="text-lg font-black text-black mb-3 break-keep">
                  우리가 하는 일은 <span className="text-yellow-500">단순</span>합니다.
                </h3>
                <p className="text-sm sm:text-base text-gray-600 font-bold leading-relaxed break-keep">
                  아이디어를 혼자서 하지 않게 만드는 것! BEEHIVE는 펀딩·콘텐츠·커뮤니티를 하나의 흐름으로 묶어 초보자도 실제로 실행 가능한 구조를 제공합니다.
                </p>

                {/* Keyword pills inside solution block */}
                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap gap-3">
                  {site.about.vision.keyword.split('·').map((k) => (
                    <span
                      key={k}
                      className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-gray-50 px-5 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-400 hover:text-black hover:border-yellow-400 hover:scale-105 cursor-default shadow-sm"
                    >
                      #{k.trim()}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* ─────────────────────────────────────────────
          3. BRAND VISION — Editorial poetic layout
      ───────────────────────────────────────────── */}
      <div className="relative py-24 sm:py-32 overflow-hidden">
        <VisionBackground />

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.span
              variants={fadeInUp}
              className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-8 block"
            >
              Brand Vision
            </motion.span>

            <motion.div variants={fadeInUp} className="space-y-6">
              <p className="text-2xl sm:text-3xl font-black text-black leading-snug break-keep">
                <span className="text-yellow-500">BEEHIVE</span>는 꿈을 키워주는 회사가 아닌,<br />
                상상으로만 남아있던 아이디어를 실현할 수 있는 플랫폼이 되고자 합니다.
              </p>

              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed font-bold">
                잘 되면 다음 단계로,<br />
                안 되면 이유를 알 수 있게.
              </p>

              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed font-bold">
                그렇게 시도 자체의 허들을 낮추는 것이<br />
                우리 BEEHIVE의 역할입니다.
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}