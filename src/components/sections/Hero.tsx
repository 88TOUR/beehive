import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-yellow-400/5 blur-3xl" />
      </div>

      <Container className="relative z-10 py-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-yellow-400/30 bg-yellow-400/5 px-6 py-2 backdrop-blur-sm">
            <span className="text-sm font-bold uppercase tracking-wider text-yellow-400">
              {site.hero.badge}
            </span>
          </div>

          {/* Large BeeHive Logo/Wordmark */}
          <div className="mt-12 mb-8">
            <h1 className="text-7xl font-black tracking-tight text-yellow-400 sm:text-8xl lg:text-9xl">
              <span className="inline-block drop-shadow-[0_0_40px_rgba(255,215,0,0.4)]">
                {site.hero.headline}
              </span>
            </h1>

            {/* Decorative elements around logo */}
            <div className="relative mt-4 flex items-center justify-center gap-4 text-yellow-400/60">
              <span className="text-3xl">✦</span>
              <div className="h-px w-16 bg-yellow-400/30" />
              <span className="text-2xl">✧</span>
              <div className="h-px w-16 bg-yellow-400/30" />
              <span className="text-3xl">✦</span>
            </div>
          </div>

          {/* Slogan */}
          {site.hero.slogan && (
            <div className="mb-6 max-w-3xl">
              <p className="text-2xl font-light italic text-white sm:text-3xl lg:text-4xl">
                {site.hero.slogan}
              </p>
            </div>
          )}

          {/* Subheadline */}
          <p className="mb-12 max-w-2xl text-lg text-white/70 sm:text-xl">
            {site.hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <a
              href={site.hero.ctaPrimary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-8 py-4 text-base font-bold text-black shadow-lg shadow-yellow-400/20 transition-all hover:scale-105 hover:bg-yellow-300 hover:shadow-xl hover:shadow-yellow-400/30"
            >
              {site.hero.ctaPrimary.label}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={site.hero.ctaSecondary.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-yellow-400/50 bg-transparent px-8 py-4 text-base font-bold text-yellow-400 transition-all hover:border-yellow-400 hover:bg-yellow-400/10"
            >
              {site.hero.ctaSecondary.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}