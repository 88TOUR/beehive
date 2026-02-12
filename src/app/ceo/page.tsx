import Header from '@/components/layout/Header';
import Ceo from '@/components/sections/Ceo';

export default function CeoPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Header />
            <div className="pt-10">
                <Ceo />
            </div>
        </main>
    );
}
