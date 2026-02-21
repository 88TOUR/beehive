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
            <section className="py-16 md:py-24 bg-[#FDF9EA]">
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
                                            비즈로 만든 핸드메이드 액세서리를 판매하는 프로젝트입니다.<br />
                                            팔찌·반지·키링 등 다양한 디자인을
                                            직접 고른 컬러 조합으로 만나볼 수 있습니다.
                                        </p>

                                        <div className="bg-[#FFF9E6] border border-yellow-200/60 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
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
                                            작은 비즈에서 시작해 하나의 형태로 완성됩니다. <br /> 취향이 드러나는 디자인을 합리적인 가격으로 제안합니다.
                                        </p>
                                    </>
                                ) : project.id === 'class-6' ? (
                                    <>
                                        <p className="mb-6 whitespace-pre-line text-gray-800">
                                            머신러닝을 처음 배우는 분들을 위한 5주 기초 스터디입니다.<br />
                                            Python 기본 문법부터 데이터 전처리와 기초 모델 구현까지,<br />
                                            실제 데이터를 활용해 차근히 익히는 입문 과정으로 진행합니다.
                                        </p>

                                        <div className="bg-[#FFF9E6] border border-yellow-200/60 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
                                            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                                                <div className="w-1.5 h-6 bg-yellow-400 rounded-full" />
                                                프로젝트 특징
                                            </h3>
                                            <ul className="space-y-4 text-gray-800 list-none pl-0">
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>Python 기본 문법과 머신러닝 개념부터 기초 모델 구현까지 단계형 커리큘럼</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>Iris·Titanic·MNIST 등 실제 데이터셋을 활용한 실습 중심 진행</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>5주 동안 주 1회 오프라인으로 신촌·홍대 인근 진행 예정</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>입문자도 따라올 수 있도록 수준에 맞춰 커리큘럼 조정</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </>
                                ) : project.id === 'social-1' ? (
                                    <>
                                        <p className="mb-6 whitespace-pre-line text-gray-800">
                                            우리들의 일상을 음식과 엮은 솔직하고 친숙한 인스타툰<br />
                                            "고독한 밥심이"의 굿즈를 판매하는 프로젝트입니다.<br />
                                            핸드폰 속에만 있던 밥심이를 소장할 수 있습니다.
                                        </p>

                                        <div className="bg-[#FFF9E6] border border-yellow-200/60 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
                                            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                                                <div className="w-1.5 h-6 bg-yellow-400 rounded-full" />
                                                프로젝트 특징
                                            </h3>
                                            <ul className="space-y-4 text-gray-800 list-none pl-0">
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>밥심이 캐릭터 키링</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>밥심이 캐릭터 수저 세트</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>밥심이 캐릭터 그릇 세트</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>시크릿 펀딩용 오리지널 공식 굿즈까지</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <p className="text-gray-800 font-medium whitespace-pre-line">
                                            우리들의 친숙한 밥심이 캐릭터와 함께 즐거운 식사를 즐겨봐요.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-6 whitespace-pre-line text-gray-800">
                                            프랑스어를 처음 시작하는 사람을 위한 소규모 입문 클래스입니다.<br />
                                            알파벳과 발음부터 인사·자기소개·기초 회화까지 5주 동안 함께 배우며,<br />
                                            부담 없이 시작하고 차근히 익히는 스터디형 프로젝트로 진행합니다.
                                        </p>

                                        <div className="bg-[#FFF9E6] border border-yellow-200/60 p-8 md:p-10 rounded-3xl my-12 shadow-sm">
                                            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                                                <div className="w-1.5 h-6 bg-yellow-400 rounded-full" />
                                                프로젝트 특징
                                            </h3>
                                            <ul className="space-y-4 text-gray-800 list-none pl-0">
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>알파벳·발음부터 기본 회화까지 이어지는 입문자 전용 커리큘럼</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>3–4명 소규모 스터디로 피드백 중심 수업</span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <span className="text-yellow-500 font-bold mt-1">✓</span>
                                                    <span>학습 자료 제공과 간단한 후기 기록</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <p className="text-gray-800 font-medium whitespace-pre-line">
                                            프랑스어를 처음 배우는 분들이 기본 표현을 차근히 익힐 수 있도록 구성했습니다.<br />
                                            5주 과정 이후에도 스스로 공부를 이어갈 수 있는 출발점을 만듭니다.
                                        </p>
                                    </>
                                )}
                            </div>

                            {/* Image Showcase */}
                            {project.id === 'social-1' ? (
                                <div className="relative">
                                    <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 hide-scrollbar cursor-grab active:cursor-grabbing" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <div key={num} className="snap-center shrink-0 w-full aspect-[4/3] relative rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                                                <img
                                                    src={`/images/babsim-${num}.jpeg`}
                                                    alt={`Babsim details ${num}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center mt-2 opacity-60">
                                        <span className="text-sm font-medium text-gray-500 flex items-center gap-2">
                                            ← 좌우로 스와이프하여 사진을 확인하세요 →
                                        </span>
                                    </div>
                                </div>
                            ) : project.id === 'product-1' ? (
                                <div className="relative">
                                    <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 hide-scrollbar cursor-grab active:cursor-grabbing" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                        {[1, 2].map((num) => (
                                            <div key={num} className="snap-center shrink-0 w-full aspect-[4/3] relative rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                                                <img
                                                    src={`/images/biz-${num}.jpeg`}
                                                    alt={`Biz Bracelet details ${num}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-center mt-2 opacity-60">
                                        <span className="text-sm font-medium text-gray-500 flex items-center gap-2">
                                            ← 좌우로 스와이프하여 사진을 확인하세요 →
                                        </span>
                                    </div>
                                </div>
                            ) : (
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
                            )}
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
