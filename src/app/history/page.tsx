import Header from '@/components/layout/Header';
import History from '@/components/sections/History';

export default function HistoryPage() {
    return (
        <main className="min-h-screen bg-white text-gray-900 selection:bg-yellow-400 selection:text-black">
            <Header />
            <div className="pt-32">
                <History />
            </div>
        </main>
    );
}
