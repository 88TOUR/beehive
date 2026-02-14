import Header from '@/components/layout/Header';
import About from '@/components/sections/About';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Header />
            <div className="pt-10">
                <About />
            </div>
        </main>
    );
}
