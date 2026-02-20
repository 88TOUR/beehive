import Header from '@/components/layout/Header';
import Ceo from '@/components/sections/Ceo';

export default function CeoPage() {
    return (
        <main className="min-h-screen bg-gray-50 text-gray-900 selection:bg-yellow-400 selection:text-black">
            <Header />
            <div className="pt-0">
                <Ceo />
            </div>
        </main>
    );
}
