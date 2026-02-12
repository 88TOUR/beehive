import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-yellow-500/20 py-24 bg-black">
      <Container>
        <h2 className="text-3xl font-bold text-yellow-400">{site.contact.title}</h2>
        <p className="mt-6 max-w-2xl text-white/70 text-lg">{site.contact.note}</p>

        <div className="mt-10">
          <a
            className="inline-flex rounded-full bg-yellow-400 px-8 py-4 text-base font-bold text-black hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg shadow-yellow-500/20"
            href={`mailto:${site.contact.email}`}
          >
            {site.contact.email}
          </a>
        </div>
      </Container>
    </section>
  );
}