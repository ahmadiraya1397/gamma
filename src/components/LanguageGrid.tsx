// filepath: src/components/LanguageGrid.tsx
import React from 'react';

// لیست زبان‌ها با لینک عکس پرچم‌های باکیفیت
const languages = [
    { name: "زبان ترکی استانبولی", code: "tr", label: "" },
    { name: "دوره زبان آلمانی", code: "de", label: "" },
    { name: "دوره آیلتس", code: "gb", label: "IELTS" },
    { name: "دوره زبان انگلیسی", code: "us", label: "" }, // پرچم آمریکا یا انگلیس
    { name: "دوره زبان ایتالیایی", code: "it", label: "" },
    { name: "دوره زبان روسی", code: "ru", label: "" },
    { name: "دوره زبان چینی", code: "cn", label: "" },
    { name: "دوره زبان فرانسه", code: "fr", label: "" },
];

export default function LanguageGrid() {
    return (
        <section className="container mx-auto px-4 mb-20 max-w-6xl">

            {/* تیترهای بامزه بالای بخش */}
            <div className="text-center mb-10 space-y-3 font-vazir">
                <div className="flex items-center justify-center gap-2 text-slate-600 text-lg md:text-xl font-bold">
                    <span className="text-pink-500 text-3xl font-black">؟</span>
                    دنبال یادگیری کدام زبان هستی
                </div>
                <div className="flex items-center justify-center gap-2 text-slate-600 text-lg md:text-xl font-bold">
                    <span className="text-pink-500 text-3xl font-black">!</span>
                    تمامی دوره های گاما <span className="bg-yellow-100 text-slate-800 px-2 rounded-lg">ساندویچیه</span>
                    <span className="text-3xl">🥪</span>
                </div>
            </div>

            {/* گرید زبان‌ها */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {languages.map((lang, idx) => (
                    <div key={idx} className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col items-center justify-center gap-4 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group shadow-sm">

                        {/* تصویر پرچم (استفاده از سرویس رایگان flagcdn) */}
                        <div className="w-16 h-16 rounded-full overflow-hidden shadow-md border-2 border-white group-hover:scale-110 transition-transform relative">
                            <img
                                src={`https://flagcdn.com/w160/${lang.code}.png`}
                                alt={lang.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* نام زبان */}
                        <div className="flex flex-col items-center">
                            {lang.label && (
                                <span className="text-[10px] font-black text-red-500 bg-red-50 px-2 py-0.5 rounded-full mb-1">
                   {lang.label}
                 </span>
                            )}
                            <span className="text-xs md:text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                 {lang.name}
               </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}