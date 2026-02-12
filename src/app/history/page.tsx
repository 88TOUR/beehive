import Header from '@/components/layout/Header';
import History from '@/components/sections/History';

export default function HistoryPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Header />
            <div className="pt-10">
                <History />
            </div>
        </main>
    );
}
