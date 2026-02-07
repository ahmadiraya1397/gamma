// filepath: src/components/Features.tsx
export default function Features() {
    return (
        <section className="py-20 container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">

                {/* باکس بزرگ ۱: خوابگاه */}
                <div className="md:col-span-2 bg-slate-900 rounded-[3rem] p-10 flex flex-col justify-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative z-10">
                        <h3 className="text-3xl font-bold text-white mb-4">🏠 خوابگاه اختصاصی</h3>
                        <p className="text-slate-400 max-w-md text-lg leading-relaxed">
                            نگران محل اقامت نباشید! گاما برای زبان‌آموزانی که از شهرهای دیگر می‌آیند، خوابگاه‌های مبله و امن در تهران و شیراز فراهم کرده است.
                        </p>
                        <button className="mt-8 bg-white/10 text-white px-6 py-3 rounded-xl backdrop-blur-md hover:bg-white hover:text-slate-900 transition-all font-bold">
                            مشاهده تصاویر خوابگاه →
                        </button>
                    </div>
                </div>

                {/* باکس کوچک ۲: اپلیکیشن */}
                <div className="bg-blue-600 rounded-[3rem] p-8 text-white flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full"></div>
                    <div>
                        <h3 className="text-2xl font-bold mb-2">📱 اپلیکیشن گاما</h3>
                        <p className="text-blue-100 text-sm">یادگیری لغات و گرامر در مترو و اتوبوس.</p>
                    </div>
                    <div className="text-5xl font-black text-white/20 self-end mt-4 group-hover:scale-110 transition-transform">APP</div>
                </div>

                {/* باکس کوچک ۳: آزمون ماک */}
                <div className="bg-slate-100 rounded-[3rem] p-8 flex flex-col justify-between group hover:bg-blue-50 transition-colors border border-slate-200">
                    <div className="text-5xl mb-4">📝</div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">آزمون‌های آزمایشی (Mock)</h3>
                        <p className="text-slate-500 text-sm">هر هفته خودت رو در شرایط واقعی آزمون بسنج.</p>
                    </div>
                </div>

                {/* باکس بزرگ ۴: کاریابی */}
                <div className="md:col-span-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[3rem] p-10 flex items-center justify-between text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-3xl font-bold mb-2">✈️ پکیج مهاجرت + کاریابی</h3>
                        <p className="text-white/80">از یادگیری زبان تا گرفتن ویزا و پیدا کردن کار در آلمان و ترکیه.</p>
                    </div>
                    <button className="bg-white text-blue-600 w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-xl hover:scale-110 transition-transform">
                        ↗
                    </button>
                </div>

            </div>
        </section>
    );
}