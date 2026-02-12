import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function About() {
  return (
    <section id="about" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400">
          {site.about.title}
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-white/70 leading-relaxed">
            {site.about.paragraphs.map((p) => (
              <p key={p} className="text-base">{p}</p>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-yellow-400/30 bg-yellow-400/5 p-8 backdrop-blur-sm">
            <div className="text-xs text-yellow-400/80 uppercase tracking-wider font-bold">Key message</div>
            <div className="mt-4 text-2xl font-bold leading-relaxed text-yellow-400">
              "각자의 빛이 모여, 하나의 가치가 되다"
            </div>
            <div className="mt-8 text-sm text-white/60">
              <span className="text-yellow-400 font-semibold">Keyword:</span> 원석 · 세공 · 협업 · 문화 · 성장
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}