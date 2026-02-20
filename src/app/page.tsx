import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';

import Values from '@/components/sections/Values';
import Services from '@/components/sections/Services';
import Explore from '@/components/sections/Explore';
import Contact from '@/components/sections/Contact';
import Stats from '@/components/sections/Stats';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 selection:bg-yellow-400 selection:text-black">
      <Header />
      <Hero />
      <Explore /> {/* 오마이컴퍼니 스타일 핵심 */}
      <Stats />
      <Values />
      <Services />
      <Contact />
    </main>
  );
}