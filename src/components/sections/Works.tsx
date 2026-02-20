import Container from '@/components/ui/Container';

const works = [
  { title: 'Project One', desc: 'Short one-liner about this work.' },
  { title: 'Project Two', desc: 'Short one-liner about this work.' },
  { title: 'Project Three', desc: 'Short one-liner about this work.' },
];

export default function Works() {
  return (
    <section id="works" className="border-t border-gray-200 py-20 bg-white">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-2xl font-black text-black">Works</h2>
          <p className="text-sm text-gray-500 font-bold">Selected projects</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w) => (
            <div
              key={w.title}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-6 hover:bg-white hover:border-yellow-400 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="text-lg font-black text-black">{w.title}</div>
              <div className="mt-2 text-sm text-gray-600 font-medium">{w.desc}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}