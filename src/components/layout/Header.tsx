'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { site } from '@/content/site';
import { smoothScroll } from '@/utils/scroll';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleContactClick = () => {
    if (pathname === '/') {
      smoothScroll('contact', true);
    } else {
      router.push('/#contact');
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-200 bg-white/90 backdrop-blur-lg shadow-sm">
      <Container>
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <div className="flex items-center">
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex items-baseline gap-3 font-bold group"
            >
              <span className="text-xl md:text-2xl text-black group-hover:scale-105 transition-transform">{site.name}</span>
              <span className="hidden sm:inline text-[10px] text-gray-500 uppercase tracking-wider">{site.type}</span>
            </Link>
          </div>

          <div className="flex items-center gap-6 md:gap-8">
            <nav className="hidden items-center gap-6 text-sm text-gray-600 md:flex">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-black transition-colors font-bold relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-400 transition-all group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <button
              onClick={handleContactClick}
              className="inline-flex rounded-full bg-black px-5 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-bold text-white hover:bg-gray-800 transition-all hover:scale-105 shadow-md active:scale-95"
            >
              Contact Us
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-black md:hidden hover:bg-gray-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="border-t border-yellow-200 py-4 md:hidden animate-in fade-in slide-in-from-top-2 duration-300">
            <nav className="flex flex-col gap-2">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-bold text-gray-700 hover:bg-yellow-50 hover:text-black rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 px-4 pt-4 border-t border-yellow-100 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleContactClick();
                  }}
                  className="flex w-full items-center justify-center rounded-xl bg-black py-3.5 text-sm font-bold text-white shadow-md active:scale-95 transition-transform"
                >
                  Contact Us
                </button>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}