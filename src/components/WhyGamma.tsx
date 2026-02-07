// filepath: src/components/WhyGamma.tsx
import React from 'react';

const RedUnderline = () => (
    <svg className="absolute -bottom-2 left-0 w-full h-3 text-red-500 transform -rotate-1" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
);

export default function WhyGamma() {
    const items = [
        { title: "۱. دوره‌های غیرترمیک و هدفمند:", desc: "دیگه خبری از کلاس‌های طولانی و خسته‌کننده نیست! دوره‌های ما کوتاه و مستقیم به سمت هدف پیش میرن." },
        { title: "۲. خداحافظ دوره‌های چند ساله:", desc: "دیگه خبری از کتاب‌های طولانی و خسته‌کننده نیست! دوره‌های ما کوتاه و مستقیم به سمت هدف پیش میرن." },
        { title: "۳. آموزش بدون مطالب قدیمی:", desc: "از کلاس‌های فشرده آلمانی گرفته تا آیلتس و مکالمه انگلیسی، همه دوره‌ها به‌روز و کاربردی هستن." },
        { title: "۴. تضمین موفقیت:", desc: "گاما بهت قول میده که اگه با برنامه پیش بری و به هدف نرسی، کلاس رایگان برات برگزار می‌کنه!" },
        { title: "۵. تنوع زبانی:", desc: "از آلمانی و انگلیسی گرفته تا ایتالیایی، ترکی، چینی و حتی کره‌ای! هر زبانی بخوای اینجاست." },
        { title: "۶. روش‌های متنوع یادگیری:", desc: "کلاس‌های حضوری، آنلاین یا حتی پکیج‌های ویدیویی. انتخاب با توئه! منتظر چی هستی؟" },
    ];

    return (
        <section className="container mx-auto px-4 mb-20 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* کارت اول: معرفی اصلی (چرا آموزشگاه گاما؟) */}
                <div className="lg:col-span-1 bg-white border border-gray-200 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center">
                    <div className="relative inline-block mb-6 mt-2">
                        <h4 className="text-slate-800 font-black text-lg relative z-10">چرا آموزشگاه گاما ؟</h4>
                        <RedUnderline />
                    </div>
                    <p className="text-slate-600 text-sm leading-8 text-justify" dir="rtl">
                        اینجا گاماست، جایی که از همون اول تکلیف معلومه! مطالب آموزشی مثل ساندویچ، مختصر و مفید بهت ارائه میشه تا وقتت تلف نشه.
                    </p>
                </div>

                {/* کارت‌های شماره‌دار (گرید ۳ ستونه) */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {items.map((item, idx) => (
                        <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow text-center">
                            <div className="relative inline-block mb-4">
                                <h5 className="text-blue-600 font-bold text-sm md:text-base relative z-10">{item.title}</h5>
                                <RedUnderline />
                            </div>
                            <p className="text-slate-500 text-xs leading-6 text-justify" dir="rtl">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}