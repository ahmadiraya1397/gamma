// filepath: src/components/ArticlesSection.tsx
import React from 'react';

const articles = [
    { title: "گذشته are چه می‌شود؟", img: "🇬🇧" },
    { title: "جمع human چه می‌شود؟", img: "🇬🇧" },
    { title: "ماه‌های سال به آلمانی", img: "🇩🇪" },
    { title: "آشنایی با آزمون OSD", img: "🇩🇪" },
];

export default function ArticlesSection() {
    return (
        <section className="container mx-auto px-4 mb-20">
            <h3 className="text-right text-xl font-bold text-slate-700 mb-6">
                جدیدترین مقالات سایت
            </h3>

            {/* اسلایدر مقالات */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide mb-12">
                {articles.map((article, idx) => (
                    <div key={idx} className="flex-shrink-0 w-64 bg-white rounded-2xl border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <div className="h-32 bg-slate-100 rounded-xl mb-3 flex items-center justify-center text-4xl">
                            {article.img}
                        </div>
                        <h4 className="font-bold text-sm text-slate-800 text-center">{article.title}</h4>
                        <p className="text-xs text-slate-500 text-center mt-2">خواندن در ۳ دقیقه</p>
                    </div>
                ))}
            </div>

            {/* دکمه بزرگ اینستاگرام */}
            <a href="#" className="block max-w-2xl mx-auto bg-white border-2 border-gray-200 rounded-2xl py-4 text-center hover:border-pink-500 hover:text-pink-600 transition-colors group">
                <div className="flex items-center justify-center gap-3 font-bold text-lg text-slate-700 group-hover:text-pink-600">
                    <span className="text-2xl">📷</span> {/* آیکون دوربین یا اینستاگرام */}
                    اینستاگرام گاما
                </div>
            </a>
        </section>
    );
}