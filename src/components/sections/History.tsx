import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function History() {
  return (
    <section id="history" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400">{site.history.title}</h2>

        <div className="mt-10 space-y-6">
          {site.history.items.map((h) => (
            <div key={h.year} className="rounded-2xl border-2 border-yellow-400/20 bg-yellow-400/5 p-8">
              <div className="flex flex-wrap items-baseline gap-4">
                <div className="text-4xl font-black text-yellow-400">{h.year}</div>
                <div className="text-xl font-bold text-white">{h.title}</div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {h.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1 text-yellow-400 font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {h.quote ? (
                <div className="mt-6 border-t border-yellow-400/20 pt-5 text-sm text-yellow-400/80 italic">
                  {h.quote}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}