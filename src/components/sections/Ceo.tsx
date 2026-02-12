import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Ceo() {
  return (
    <section id="ceo" className="border-t border-yellow-500/20 py-24 bg-black min-h-[60vh]">
      <Container>
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-yellow-400 mb-12 text-center">
            {site.greeting.title}
            </h2>

            <div className="relative rounded-2xl border border-yellow-400/20 bg-yellow-400/5 p-10 md:p-16 backdrop-blur-sm">
                <div className="absolute -top-6 -left-6 text-6xl text-yellow-400/20 font-serif">"</div>
                
                <div className="space-y-6 text-lg text-white/80 leading-loose font-light">
                    {site.greeting.paragraphs.map((p, index) => (
                    <p key={index}>{p}</p>
                    ))}
                </div>

                <div className="mt-12 flex items-center justify-end gap-4 border-t border-yellow-400/10 pt-8">
                    <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-400">이경훈</div>
                        <div className="text-sm text-yellow-500/70 uppercase tracking-widest mt-1">GACHI CEO</div>
                    </div>
                </div>
                 <div className="absolute -bottom-6 -right-6 text-6xl text-yellow-400/20 font-serif rotate-180">"</div>
            </div>
        </div>
      </Container>
    </section>
  );
}
