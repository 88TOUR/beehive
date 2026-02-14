import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Team() {
  return (
    <section id="team" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400">{site.team.title}</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-yellow-400/20 bg-yellow-400/5 p-8">
            <div className="text-xl font-bold text-yellow-400">Organization Chart</div>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {site.team.org.map((m) => (
                <li key={m.role} className="flex items-center justify-between gap-4">
                  <span className="text-white/50">{m.role}</span>
                  <span className="font-bold text-yellow-400">{m.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-yellow-400/20 bg-yellow-400/5 p-8">
            <div className="text-xl font-bold text-yellow-400">{site.greeting.title}</div>
            <div className="mt-6 space-y-4 text-sm text-white/70">
              {site.greeting.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}