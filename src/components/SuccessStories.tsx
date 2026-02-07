// filepath: src/components/SuccessStories.tsx
"use client";

const stories = [
    { id: 1, name: "سارا محمدی", course: "آیلتس (IELTS)", score: "Band 8.0", image: "👩🏻‍🎓", quote: "با متد گاما تو ۶ ماه به نمره‌ای که می‌خواستم رسیدم." },
    { id: 2, name: "علی کریمی", course: "آلمانی (Goethe)", score: "B2 - Gut", image: "👨🏻‍💻", quote: "برای ویزای کاری آلمان نیاز به مدرک داشتم و اینجا بهترین بود." },
    { id: 3, name: "مریم راد", course: "ترکی (Tömer)", score: "C1 - 96", image: "👩🏻‍🏫", quote: "کلاس‌های مکالمه عالی بود، الان راحت تو استانبول زندگی می‌کنم." },
    { id: 4, name: "پوریا تابان", course: "آیلتس (IELTS)", score: "Band 7.5", image: "👨🏻‍🎓", quote: "فکر نمی‌کردم بتونم تو ۳ ماه نمره ۷.۵ بگیرم!" },
];

export default function SuccessStories() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold bg-blue-100 px-4 py-1 rounded-full text-sm">نتایج واقعی</span>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-800 mt-4 mb-4">دیوار افتخارات گاما</h2>
                    <p className="text-slate-500 text-lg">بیش از ۵۰۰۰ کارنامه موفق در سال گذشته</p>
                </div>

                {/* کارت‌ها */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stories.map((story) => (
                        <div key={story.id} className="group relative bg-white p-8 rounded-[2.5rem] hover:bg-slate-900 transition-colors duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100">

                            {/* آیکون نقل قول */}
                            <div className="absolute top-8 left-8 text-6xl text-blue-100 opacity-50 group-hover:text-white/10 font-serif">"</div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-white/10 transition-colors">
                                    {story.image}
                                </div>

                                <div className="mb-6">
                                    <span className="block text-xs font-bold text-blue-600 mb-2 group-hover:text-blue-400 uppercase tracking-wider">{story.course}</span>
                                    <div className="text-4xl font-black text-slate-800 group-hover:text-white mb-1">{story.score}</div>
                                    <h3 className="text-lg font-medium text-slate-500 group-hover:text-slate-400">{story.name}</h3>
                                </div>

                                <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-300 border-t border-slate-100 group-hover:border-white/10 pt-4">
                                    {story.quote}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}