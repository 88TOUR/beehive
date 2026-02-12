import Link from 'next/link';
import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/95 backdrop-blur-lg">
      <Container>
        <div className="flex h-20 items-center gap-4">
          <Link href="/" className="flex items-baseline gap-3 font-bold">
            <span className="text-2xl text-yellow-400">{site.name}</span>
            <span className="text-xs text-yellow-500/70 uppercase tracking-wider">{site.type}</span>
          </Link>

          <nav className="ml-8 hidden items-center gap-6 text-sm text-white/80 md:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-yellow-400 transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {/* Search */}
            <div className="hidden items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/5 px-4 py-2.5 md:flex hover:border-yellow-500/50 transition-colors">
              <span className="text-yellow-400">⌘</span>
              <input
                className="w-56 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                placeholder="검색 (예: 협업, 브랜딩, 커뮤니티)"
              />
            </div>

            <a
              href="#contact"
              className="rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg shadow-yellow-500/20"
            >
              Contact Us
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}