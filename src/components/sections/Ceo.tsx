import Container from '@/components/ui/Container';
import localFont from 'next/font/local';

const yeonwoo = localFont({
  src: '../../app/fonts/Yeonwoo.ttf',
  display: 'swap',
});

export default function Ceo() {
  return (
    <section className="bg-black text-white py-12">
      <Container>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
            {/* Left Column - Header & Name */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-12 lg:space-y-16">
              {/* Header Section */}
              <div className="pt-0">
                <h2 className="text-[28px] sm:text-[36px] font-bold leading-tight break-keep">
                  <span className="text-yellow-400">Beehive</span>는<br />
                  거창한 목표에서<br />
                  시작하지 않았습니다.
                </h2>
                <p className="mt-4 text-[13px] sm:text-[14px] text-gray-400 font-light max-w-lg leading-relaxed break-keep">
                  기회가 없어서 멈춰본 사람들이 만든 플랫폼입니다.
                </p>
              </div>

              {/* Name Section */}
              <div className="relative pt-8 lg:pt-0">
                <span className="block text-[10px] font-medium tracking-[0.2em] text-gray-500 mb-2 sm:mb-4 uppercase">
                  Representative (CEO)
                </span>
                <h3 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-3 text-white">
                  LEE<br />
                  KYEONG<br />
                  HOON .
                </h3>
              </div>
            </div>

            {/* Right Column - Story */}
            <div className="lg:col-span-7 lg:pl-32 pt-1 border-t border-white/30 lg:border-t-0">
              <div className="hidden lg:block w-12 h-[1px] bg-white/30 mb-5"></div>

              <div className="space-y-4 text-[14px] font-light leading-relaxed text-gray-300 break-keep mt-6 lg:mt-0">
                <p>
                  저는 음악을 전공했습니다.<br />
                  그런데 졸업하고 나니<br />
                  무언가를 시작하는 것조차 쉽지 않았습니다.
                </p>
                <p>
                  경력은 없고,<br />
                  기회도 없고,
                </p>
                <p>
                  그때 많은 청년들이 시작조차<br />
                  어려워한다는 것을 느꼈습니다.<br />
                  그래서 비하이브를 만들었습니다.
                </p>
                <p>
                  아이디어가 있으면<br />
                  직접 꺼내놓고,<br />
                  작게라도 시작해볼 수 있는 곳.
                </p>
                <p>
                  도전이 말로 끝나지 않고<br />
                  프로젝트로 남는 구조.
                </p>
                <div className="pt-3">
                  <p className="text-white font-bold text-lg mb-1">
                    우리는 특별한 사람을 찾지 않습니다.
                  </p>
                  <p className="text-white font-bold text-lg">
                    지금 <span className="text-yellow-400">우리와 함께할 사람</span>을 찾습니다.
                  </p>
                </div>

                <div className={`pt-8 text-3xl text-gray-500 ${yeonwoo.className}`}>
                  대표 이경훈
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
