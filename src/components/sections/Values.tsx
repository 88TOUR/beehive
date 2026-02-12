import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Values() {
  return (
    <section id="values" className="border-t border-yellow-500/20 bg-black py-24">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-3xl font-bold text-yellow-400">{site.values.title}</h2>
          {site.values.subtitle && (
            <p className="text-4xl font-black text-yellow-400/30 tracking-[0.5em]">{site.values.subtitle}</p>
          )}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.values.items.map((v) => (
            <div
              key={v.key}
              className="group rounded-2xl border-2 border-yellow-400/20 bg-yellow-400/5 p-7 hover:border-yellow-400/50 hover:bg-yellow-400/10 transition-all hover:scale-105"
            >
              <div className="text-5xl font-black text-yellow-400">{v.key}</div>
              <div className="mt-4 text-lg font-bold text-white">{v.title}</div>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-base text-white/50 italic">{site.values.footnote}</p>
      </Container>
    </section>
  );
}