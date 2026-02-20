'use client';

import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Single Hexagon Wireframe
const Hexagon = ({ size, color = "#eab308", opacity = 0.8 }: { size: number, color?: string, opacity?: number }) => {
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60) * (Math.PI / 180);
    points.push({
      x: Math.cos(angle) * size,
      y: Math.sin(angle) * size
    });
  }
  const pathData = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <motion.path
      d={pathData}
      fill="none"
      stroke={color}
      strokeWidth="1.2"
      strokeOpacity={opacity}
    />
  );
};

export default function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Independent parallax speeds for scattered elements
  const yFast = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yMid = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const opacityIn = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} id="services" className="bg-white py-24 sm:py-32 md:py-48 relative overflow-hidden border-b border-gray-200">
      <Container>
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">

          {/* Right Column: Rich Scattered Hexagons (Denser Field) */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[700px] flex items-center justify-center">
            <motion.div
              style={{ opacity: opacityIn }}
              className="relative w-full h-full perspective-[1000px]"
            >
              <svg viewBox="-280 -380 560 760" className="w-[120%] h-[120%] overflow-visible">

                {/* Denser scattered field of hexagons */}

                {/* Group 1: Fast Moving (Foreground-ish) */}
                <motion.g style={{ y: yFast }}>
                  <g transform="translate(-180, -250)"><Hexagon size={40} opacity={0.6} /></g>
                  <g transform="translate(-60, 120)"><Hexagon size={55} opacity={0.4} /></g>
                  <g transform="translate(180, 280)"><Hexagon size={45} opacity={0.5} /></g>
                  <g transform="translate(40, -320)"><Hexagon size={30} opacity={0.2} /></g>
                </motion.g>

                {/* Group 2: Slow Moving (Background-ish) */}
                <motion.g style={{ y: ySlow }}>
                  <g transform="translate(160, -80)">
                    <Hexagon size={95} opacity={0.9} />
                    <Hexagon size={45} opacity={0.2} />
                  </g>
                  <g transform="translate(-200, 180)"><Hexagon size={40} opacity={0.3} /></g>
                  <g transform="translate(80, 320)"><Hexagon size={35} opacity={0.15} /></g>
                  <g transform="translate(-120, -310)"><Hexagon size={30} opacity={0.2} /></g>
                </motion.g>

                {/* Group 3: Mid Moving (Middle Ground) */}
                <motion.g style={{ y: yMid }}>
                  <g transform="translate(180, 150)"><Hexagon size={65} opacity={0.7} /></g>
                  <g transform="translate(-100, -100)"><Hexagon size={50} opacity={0.5} /></g>
                  <g transform="translate(20, 220)"><Hexagon size={45} opacity={0.4} /></g>
                  <g transform="translate(-220, -50)"><Hexagon size={35} opacity={0.3} /></g>
                  <g transform="translate(200, -260)"><Hexagon size={30} opacity={0.25} /></g>
                </motion.g>

                {/* Linking subtle tech-lines (Connecting the dots - Denser) */}
                <motion.path
                  d="M -180 -250 L 160 -80 M 160 -80 L 180 150 M -100 -100 L -60 120 M -60 120 L -200 180 M 180 150 L 80 320 M -120 -310 L 40 -320"
                  stroke="#eab308"
                  strokeWidth="0.5"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Radial ambient light (Yellow) */}
              <div className="absolute inset-0 bg-radial-gradient from-yellow-100/50 to-transparent blur-[130px] pointer-events-none" />
            </motion.div>
          </div>

          {/* Left Column: Content */}
          <div className="w-full lg:w-1/2 space-y-12 lg:py-12">

            {/* Header Area */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[10px] sm:text-xs font-black text-yellow-500 tracking-[0.2em] uppercase"
              >
                SERVICES
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-2xl sm:text-3xl font-black text-black leading-snug whitespace-pre-line"
              >
                {site.services.headline}
              </motion.h2>
            </div>

            {/* Services List */}
            <div className="space-y-10 md:space-y-14">
              {site.services.items.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="space-y-3 group"
                >
                  <h3
                    className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-yellow-500 transition-all duration-500"
                  >
                    {item.title}
                  </h3>
                  <div className="space-y-2">
                    {item.bullets?.map((bullet, i) => (
                      <p key={i} className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed max-w-lg transition-colors duration-300 group-hover:text-black">
                        • {bullet}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}