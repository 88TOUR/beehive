import Container from '@/components/ui/Container';
import { site } from '@/content/site';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-gray-200 py-24 bg-gray-50">
      <Container>
        <h2 className="text-3xl font-black text-black">{site.contact.title}</h2>
        <p className="mt-6 max-w-2xl text-gray-600 font-medium text-lg">{site.contact.note}</p>

        <div className="mt-10">
          <a
            className="inline-flex rounded-full bg-black px-8 py-4 text-base font-bold text-white hover:bg-gray-800 transition-all hover:scale-105 shadow-md active:scale-95"
            href={`mailto:${site.contact.email}`}
          >
            {site.contact.email}
          </a>
        </div>
      </Container>
    </section>
  );
}