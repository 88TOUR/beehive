'use client';

import { useMemo, useRef, useState, useEffect } from 'react';
import Container from '@/components/ui/Container';
import { explore, exploreFunding } from '@/content/site';
import { motion, useScroll, useTransform } from 'framer-motion';

type Tab = (typeof explore.tabs)[number];

// 타입 안전하게 - funding 데이터 구조가 업데이트 되었으므로 any cast를 줄일 수 있음
// 하지만 기존 코드 호환을 위해 유연하게.
type FundingItem = {
  id: string;
  title: string;
  creator?: string; // 새로 추가된 필드
  image: string;
  percent: number;
  amount: number;
  daysLeft: number;
  href: string;
  type?: string;
};

function formatKRW(n: number) {
  return n.toLocaleString('ko-KR') + '원';
}

export default function Explore() {
  const [activeTab, setActiveTab] = useState<Tab>('전체');
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const items = useMemo<FundingItem[]>(() => {
    // @ts-ignore - dynamic access to new key
    const classItems = Array.isArray(exploreFunding.클래스) ? [...exploreFunding.클래스] : [];
    // @ts-ignore
    const productItems = Array.isArray(exploreFunding.프로덕트) ? [...exploreFunding.프로덕트] : [];
    // @ts-ignore
    const socialItems = Array.isArray(exploreFunding.소셜리티) ? [...exploreFunding.소셜리티] : [];

    // Add type info if missing in data (helper)
    const cItems = classItems.map(i => ({ ...i, type: '클래스' }));
    const pItems = productItems.map(i => ({ ...i, type: '프로덕트' }));
    const sItems = socialItems.map(i => ({ ...i, type: '소셜리티' }));

    if (activeTab === '전체') return [...cItems, ...pItems, ...sItems];
    if (activeTab === '클래스') return cItems;
    if (activeTab === '프로덕트') return pItems;
    // @ts-ignore
    if (activeTab === '소셜리티') return sItems;
    return [];
  }, [activeTab]);

  // Horizontal scroll logic
  // 전체 너비 계산이 필요하지만, 대략적으로 items 갯수에 비례하게 설정하거나
  // 100% -> -100% 로 이동하되, 마지막 아이템이 화면에 걸치도록 조정
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section id="works" className="bg-black relative">
      {/* 
        Sticky Scroll Container 
        높이를 크게 주어 스크롤 영역 확보 (ex: 300vh)
        내부 컨텐츠는 sticky로 고정
      */}
      <div ref={targetRef} className="h-[300vh] relative">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

          <Container>
            <div className="mb-8 md:mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-yellow-400/10 px-3 py-1 text-xs text-yellow-400 font-bold mb-4">
                <span>with BEEHIVE</span>
              </div>
              <h2 className="text-3xl font-bold text-yellow-400 md:text-5xl">
                아이디어가 펀딩으로<br className="md:hidden" /> 이어지는 프로젝트
              </h2>

              {/* Tabs */}
              <div className="mt-8 flex flex-wrap gap-2">
                {explore.tabs.map((t) => {
                  const active = t === activeTab;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setActiveTab(t)}
                      className={[
                        'rounded-full border px-4 py-2 text-sm transition font-bold',
                        active
                          ? 'border-yellow-400 bg-yellow-400 text-black'
                          : 'border-yellow-400/30 bg-yellow-400/5 text-white/70 hover:bg-yellow-400/10',
                      ].join(' ')}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </Container>

          {/* Horizontal Scroll Track */}
          <div className="w-full relative pl-[max(1rem,calc((100vw-1280px)/2+2rem))]">
            {/* Container padding-left logic approximation */}
            <motion.div
              style={{ x }}
              className="flex gap-6 w-max"
            >
              {items.map((it, idx) => (
                <div
                  key={it.id}
                  className="w-[280px] sm:w-[320px] flex-none group"
                >
                  {/* Image Area */}
                  <div className="relative overflow-hidden rounded-xl bg-gray-900 border border-white/10 aspect-[4/3]">
                    <a href={it.href ?? '#'} className="block h-full w-full">
                      <img
                        src={it.image}
                        alt={it.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </a>
                    <button
                      type="button"
                      className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-yellow-400 hover:text-black transition-colors"
                      aria-label="like"
                    >
                      ♡
                    </button>
                  </div>

                  {/* Content Area */}
                  <div className="mt-4 flex flex-col gap-1">
                    {/* Badge / Creator */}
                    <div className="text-xs font-bold text-white/60 mb-1">
                      {it.creator || it.type || activeTab}
                    </div>

                    {/* Title */}
                    <a href={it.href ?? '#'} className="block">
                      <h3 className="text-xl font-bold leading-tight text-white group-hover:text-yellow-400 transition-colors line-clamp-2">
                        {it.title}
                      </h3>
                    </a>

                    {/* Percent & Amount */}
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-xl font-black text-red-500">{it.percent}%</span>
                      <span className="text-sm font-bold text-white/40">달성</span>
                    </div>
                  </div>
                </div>
              ))}
              {/* End spacer */}
              <div className="w-[10vw]"></div>
            </motion.div>
          </div>

        </div>
      </div >
    </section >
  );
}