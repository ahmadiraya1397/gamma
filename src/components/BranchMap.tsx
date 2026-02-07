// filepath: src/components/BranchMap.tsx
"use client";
import { useState } from 'react';

const branches = [
    {
        id: 1,
        name: "شعبه مرکزی (شیراز - خلدبرین)",
        address: "شیراز، بلوار بهشتی، نبش کوچه ۱۸",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.766792618963!2d52.5200613!3d29.6225100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fb2120000000001%3A0x123456789abcdef!2z2YXYs9iz2Ycg2LLYqNin2YYg2qFhbWE!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
    },
    {
        id: 2,
        name: "شعبه معالی‌آباد (کودکان)",
        address: "شیراز، معالی‌آباد، انتهای بهاران",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3461.5!2d52.4741!3d29.6358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDM4JzA4LjkiTiA1MsKwMjgnMjYuOCJF!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
    },
    {
        id: 3,
        name: "شعبه تهران (میرداماد)",
        address: "تهران، میرداماد، جنب پمپ بنزین",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.5!2d51.4231!3d35.7592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDQ1JzMzLjEiTiA1McKwMjUnMjMuMiJF!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
    },
];

export default function BranchMap() {
    const [activeBranch, setActiveBranch] = useState(branches[0]);

    return (
        <section className="my-24 px-4 container mx-auto" id="branches">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-4">شعب حضوری گاما</h2>
                <p className="text-muted-foreground">برای مسیریابی روی شعبه مورد نظر کلیک کنید</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* لیست دکمه‌ها */}
                <div className="flex flex-col gap-4">
                    {branches.map((branch) => (
                        <button
                            key={branch.id}
                            onClick={() => setActiveBranch(branch)}
                            className={`p-6 rounded-2xl text-right transition-all border-2 ${
                                activeBranch.id === branch.id
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-105'
                                    : 'bg-white text-slate-700 border-slate-100 hover:border-blue-200 hover:bg-blue-50'
                            }`}
                        >
                            <h3 className="font-bold text-lg mb-1">{branch.name}</h3>
                            <p className={`text-sm ${activeBranch.id === branch.id ? 'text-blue-100' : 'text-slate-400'}`}>
                                {branch.address}
                            </p>
                        </button>
                    ))}
                </div>

                {/* نمایش نقشه */}
                <div className="lg:col-span-2 h-[400px] bg-slate-100 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl relative">
                    <iframe
                        src={activeBranch.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 w-full h-full"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}