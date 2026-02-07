// filepath: src/components/Testimonials.tsx
import React from 'react';

const RedUnderline = () => (
    <svg className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-32 h-3 text-red-500" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 5 Q 50 12 100 5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
);

export default function Testimonials() {
    return (
        <section className="container mx-auto px-4 mb-20">
            {/* تیتر بخش */}
            <div className="bg-white rounded-t-3xl border border-b-0 border-gray-200 p-6 text-center shadow-sm max-w-5xl mx-auto">
                <div className="relative inline-block">
                    <h2 className="text-blue-600 font-bold text-xl md:text-2xl relative z-10">نظرات زبان آموزان درباره گاما</h2>
                    <RedUnderline />
                </div>
            </div>

            {/* اسلایدر ویدیوها */}
            <div className="bg-white border border-gray-200 rounded-3xl rounded-t-none p-6 shadow-sm max-w-5xl mx-auto overflow-hidden">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                    {/* تکرار ۶ ویدیو به عنوان نمونه */}
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div key={item} className="flex-shrink-0 w-40 md:w-48 aspect-[9/16] bg-slate-800 rounded-2xl relative overflow-hidden group cursor-pointer snap-center">
                            {/* دکمه Play */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                                    ▶
                                </div>
                            </div>
                            {/* متن پایین ویدیو */}
                            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-white text-xs font-bold text-center">رضایت هنرجو {item}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}