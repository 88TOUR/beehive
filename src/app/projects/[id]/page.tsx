import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Container from '@/components/ui/Container';
import { exploreFunding } from '@/content/site';
import Image from 'next/image';

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return [
        { id: 'class-6' },
        { id: 'class-3' },
        { id: 'product-1' },
        { id: 'social-1' }
    ];
}

export default async function ProjectPage({ params }: PageProps) {
    const { id } = await params;

    const allProjects = [
        ...exploreFunding.클래스.map(p => ({ ...p, category: '클래스' })),
        ...exploreFunding.프로덕트.map(p => ({ ...p, category: '프로덕트' })),
        ...exploreFunding.소셜리티.map(p => ({ ...p, category: '소셜리티' })),
    ];

    const project = allProjects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-gray-50 text-gray-900 selection:bg-yellow-400 selection:text-black">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] w-full bg-white border-b border-gray-200">
                <div className="absolute inset-0 z-0">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-center opacity-90"
                    />
                    {/* Updated Gradient for White Theme: Lighter overlay that fades into white */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>

                <Container className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24">
                    <div className="max-w-4xl">
                        <span className="inline-block px-4 py-1.5 bg-yellow-400 text-black rounded-full text-sm font-bold tracking-widest shadow-sm mb-6 uppercase">
                            {project.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight text-black">
                            {project.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 font-medium flex items-center gap-2">
                            by <span className="text-black font-bold border-b-2 border-yellow-400">{project.creator}</span>
                        </p>
                    </div>
                </Container>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-24 bg-white">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                        {/* Main Content Area (Spans 8 columns on large screens) */}
                        <div className="lg:col-span-8 space-y-16">

                            {/* Intro Text */}
                            <div className="prose prose-lg md:prose-xl text-gray-800 max-w-none font-medium leading-relaxed">
                                <h2 className="text-3xl font-black mb-8 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-sm">💡</span>
                                    About the Project
                                </h2>
                                {project.id === 'product-1' ? (
                                    <>
                                        <p className="mb-6 whitespace-pre-line">
                                            비즈로 만든 핸드메이드 액세서리를 판매하는 프로젝트입니다.
                                            팔찌·반지·키링 등 다양한 디자인을
                                            직접 고른 컬러 조합으로 만나볼 수 있습니다.
                                        </p>

                                        <div className="bg-yellow-50/50 border border-yellow-100 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
                                            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                                                <div className="w-1.5 h-6 bg-yellow-400 rounded-full" />
                                                프로젝트의 특징
                                            </h3>
                                            <ul className="space-y-4 text-gray-800 list-none pl-0">
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>팔찌·반지·키링 등 비즈 액세서리 판매</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>컬러 조합과 디자인 선택 가능한 핸드메이드 제품</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>3,000–7,000원 내 아이템별 가격 구성</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>합정·홍대 인근 픽업 또는 현장 판매 예정</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <p className="text-gray-600 font-medium">
                                            작은 비즈로 완성한, 나만의 취향 한 조각
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-6">
                                            <strong className="text-black">{project.title}</strong> 프로젝트에 오신 것을 환영합니다. BEEHIVE와 함께 상상을 현실로 만들어가는 소중한 발걸음입니다.
                                            이 프로젝트는 단순한 아이디어를 넘어, 실현 가능한 가치와 뜻깊은 경험을 공유하기 위해 기획되었습니다.
                                        </p>

                                        <div className="bg-gray-50 border border-gray-200 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
                                            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                                                <div className="w-1.5 h-6 bg-yellow-400 rounded-full" />
                                                프로젝트의 특징
                                            </h3>
                                            <ul className="space-y-4 text-gray-700 list-none pl-0">
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>오직 BEEHIVE에서만 만날 수 있는 특별한 구성입니다.</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>초보자부터 전문가까지 쉽게 참여할 수 있도록 체계적인 가이드를 제공합니다.</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>함께 성장하고 응원하는 든든한 커뮤니티 네트워킹을 지원합니다.</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <p className="text-gray-600">
                                            많은 기대와 응원 부탁드리며, 후원자님들께 그 이상의 가치와 완성도로 보답하겠습니다.
                                            지금 바로 참여하여 새로운 변화를 경험해 보세요!
                                        </p>
                                    </>
                                )}
                            </div>

                            {/* Image Showcase */}
                            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-gray-100 shadow-md group">
                                <img
                                    src={project.image}
                                    alt={`${project.title} detail display`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 place-items-center grid bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                    <span className="text-black bg-white/90 font-bold tracking-widest uppercase shadow-lg px-8 py-3 rounded-full">
                                        View Details
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Sticky Card (Spans 4 columns) */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-32 bg-white border border-gray-200 rounded-[2rem] p-8 md:p-10 shadow-xl shadow-gray-200/50">
                                <h3 className="text-2xl font-black mb-8 text-black border-b border-gray-100 pb-4">펀딩 현황</h3>

                                <div className="space-y-8">
                                    {/* Amount Box */}
                                    <div>
                                        <div className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">모인 금액</div>
                                        <div className="text-4xl md:text-5xl font-black text-black flex items-baseline gap-1">
                                            {project.amount.toLocaleString()} <span className="text-xl font-bold text-gray-500">원</span>
                                        </div>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                                            <div className="text-sm font-bold text-gray-500 mb-1">달성률</div>
                                            <div className="text-2xl font-black text-black">{project.percent}%</div>
                                        </div>
                                        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                                            <div className="text-sm font-bold text-gray-500 mb-1">남은 기간</div>
                                            <div className="text-2xl font-black text-black">{project.daysLeft}일</div>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                                        <div
                                            className="h-full bg-yellow-400 transition-all duration-1000 ease-out relative"
                                            style={{ width: `${Math.min(project.percent, 100)}%` }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30" />
                                        </div>
                                    </div>



                                    {/* Creator Profile */}
                                    <div className="pt-8 mt-2 border-t border-gray-100 flex items-center gap-4">
                                        <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center text-xl font-bold text-yellow-400 shadow-md">
                                            {project.creator.substring(0, 1)}
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">크리에이터</div>
                                            <div className="font-black text-lg text-black">{project.creator}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>
        </main>
    );
}
