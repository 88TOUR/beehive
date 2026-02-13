import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function History() {
  return (
    <section id="history" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400 mb-16">{site.history.title}</h2>

        <div className="relative border-l border-yellow-400/20 ml-3 md:ml-6 space-y-16">
          {site.history.items.map((h, i) => (
            <div key={h.year} className="relative pl-8 md:pl-12">
              {/* Dot on the line */}
              <span className="absolute -left-[5px] top-3 h-2.5 w-2.5 rounded-full bg-yellow-400 ring-4 ring-black" />

              {/* Year & Title */}
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 mb-6">
                <span className="text-5xl font-black text-yellow-400 tracking-tighter leading-none">
                  {h.year}
                </span>
                <h3 className="text-xl font-bold text-white leading-none">
                  {h.title}
                </h3>
              </div>

              {/* Content */}
              <ul className="space-y-3 text-white/70">
                {h.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-yellow-400/50 flex-shrink-0" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}