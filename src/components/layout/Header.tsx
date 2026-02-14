'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/95 backdrop-blur-lg">
      <Container>
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-baseline gap-3 font-bold group">
              <span className="text-xl md:text-2xl text-yellow-400 group-hover:scale-105 transition-transform">{site.name}</span>
              <span className="hidden sm:inline text-[10px] text-yellow-500/70 uppercase tracking-wider">{site.type}</span>
            </Link>

            <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-yellow-400 transition-colors font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-yellow-400 transition-all group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Search - Hidden on small mobile */}
            <div className="hidden items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/5 px-4 py-2 md:flex hover:border-yellow-500/50 transition-colors cursor-pointer group">
              <span className="text-yellow-400 group-hover:scale-110 transition-transform">⌘</span>
              <span className="text-sm text-white/40">Search...</span>
            </div>

            <a
              href="#contact"
              className="hidden xs:inline-flex rounded-full bg-yellow-400 px-5 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-bold text-black hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg shadow-yellow-500/20 active:scale-95"
            >
              Contact Us
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/30 text-yellow-400 md:hidden hover:bg-yellow-400/10 transition-colors"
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
          <div className="border-t border-yellow-500/10 py-4 md:hidden animate-in fade-in slide-in-from-top-2 duration-300">
            <nav className="flex flex-col gap-2">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-white/80 hover:bg-yellow-400/10 hover:text-yellow-400 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 px-4 pt-4 border-t border-yellow-500/10 flex flex-col gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 px-4 py-3">
                  <span className="text-yellow-400 text-lg">⌘</span>
                  <input
                    className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                    placeholder="Search..."
                  />
                </div>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-yellow-400 py-3.5 text-sm font-bold text-black"
                >
                  Contact Us
                </a>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}