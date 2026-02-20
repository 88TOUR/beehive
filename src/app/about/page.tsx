import Header from '@/components/layout/Header';
import About from '@/components/sections/About';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-gray-50 text-gray-900 selection:bg-yellow-400 selection:text-black">
            <Header />
            <div className="pt-0">
                <About />
            </div>
        </main>
    );
}
