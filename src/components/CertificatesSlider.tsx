// filepath: src/components/CertificatesSlider.tsx
import React from 'react';

export default function CertificatesSlider() {
    return (
        <section className="container mx-auto px-4 mb-20">
            <h3 className="text-center text-2xl font-black text-slate-800 mb-8">
                کارنامه های زبان آموزان آموزشگاه گاما
            </h3>

            {/* کانتینر اسکرول افقی */}
            <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="flex-shrink-0 w-64 md:w-72 bg-white border border-gray-200 p-2 rounded-2xl shadow-sm snap-center relative group cursor-pointer hover:shadow-lg transition-shadow">
                        {/* عکس کارنامه (فعلا پلس‌هولدر) */}
                        <div className="aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-4xl font-bold opacity-20 rotate-45">
                                GAMA
                            </div>
                            {/* شبیه‌سازی متن‌های کارنامه */}
                            <div className="p-4 space-y-2 opacity-50 text-[8px]">
                                <div className="h-2 w-1/2 bg-slate-400 rounded"></div>
                                <div className="h-2 w-3/4 bg-slate-400 rounded"></div>
                                <div className="h-2 w-full bg-slate-400 rounded"></div>
                                <div className="h-20 w-full bg-slate-200 rounded mt-4"></div>
                            </div>
                        </div>

                        {/* مُهر سبز قبولی (طبق عکس) */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-20 border-4 border-green-600 rounded-xl flex items-center justify-center -rotate-12 opacity-90 backdrop-blur-sm bg-white/30 shadow-lg">
                            <div className="text-center">
                                <span className="block text-green-700 font-black text-lg">قبولی در آزمون</span>
                                <span className="block text-green-800 text-sm font-bold">آیلتس ۷ آکادمیک</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}