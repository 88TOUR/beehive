import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function History() {
  return (
    <section id="history" className="border-t border-gray-200 py-24 bg-white">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-black mb-16">{site.history.title}</h2>

          <div className="relative border-l-2 border-yellow-400 ml-3 md:ml-6 space-y-16">
            {site.history.items.map((h, i) => (
              <div key={h.year} className="relative pl-8 md:pl-12">
                {/* Dot on the line */}
                <span className="absolute -left-[7px] top-3 h-3 w-3 rounded-full bg-yellow-400 ring-4 ring-white shadow-sm" />

                {/* Year & Title */}
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 mb-6">
                  <span className="text-5xl font-black text-black tracking-tighter leading-none">
                    {h.year}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 leading-none">
                    {h.title}
                  </h3>
                </div>

                {/* Content */}
                <ul className="space-y-3 text-gray-600 font-medium">
                  {h.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}