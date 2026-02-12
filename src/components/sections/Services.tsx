import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Services() {
  return (
    <section id="services" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400">{site.services.title}</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {site.services.items.map((s) => (
            <div key={s.title} className="rounded-2xl border-2 border-yellow-400/20 bg-yellow-400/5 p-8 hover:border-yellow-400/40 transition-all">
              <div className="text-xl font-bold text-yellow-400">{s.title}</div>
              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1 text-yellow-400 font-bold">•</span>
                    <span>{b}</span>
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