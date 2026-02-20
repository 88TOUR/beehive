import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Team() {
  return (
    <section id="team" className="border-t border-gray-200 py-24 bg-gray-50">
      <Container>
        <h2 className="text-3xl font-black text-black">{site.team.title}</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="text-xl font-black text-yellow-500">Organization Chart</div>
            <ul className="mt-6 space-y-3 text-sm text-gray-600 font-bold">
              {site.team.org.map((m) => (
                <li key={m.role} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <span className="text-gray-500">{m.role}</span>
                  <span className="font-black text-black">{m.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="text-xl font-black text-yellow-500">{site.greeting.title}</div>
            <div className="mt-6 space-y-4 text-sm text-gray-700 font-medium leading-relaxed">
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