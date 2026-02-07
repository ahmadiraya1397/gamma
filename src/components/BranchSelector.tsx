// filepath: src/components/BranchSelector.tsx
"use client";
import { useState } from 'react';

const branches = [
    { id: 'tehran', name: 'شعب تهران', address: 'میرداماد، جنب پمپ بنزین، پلاک ۱۷۷', phone: '۰۲۱-۹۱۰۰۲۳۴۹' },
    { id: 'shiraz', name: 'شعب شیراز', address: 'خلدبرین، روبروی درب اصلی پارک، نبش کوچه ۱۸', phone: '۰۷۱-۹۱۰۰۲۳۴۹' },
    { id: 'tabriz', name: 'شعبه تبریز', address: 'تبریز، ولیعصر، میدان بهارستان، ابتدای گلبار دوم', phone: '۰۹۱۹۰۱۹۶۴۶۹' }, // طبق عکس زرد شده
    { id: 'isfahan', name: 'شعب اصفهان', address: 'مرداویج، شیخ صدوق جنوبی، ابتدای کوچه ۳', phone: '۰۳۱-۹۱۰۰۲۳۴۹' },
    { id: 'mashhad', name: 'شعبه مشهد', address: 'فلسطین ۸، پلاک ۱۲', phone: '۰۵۱-۹۱۰۰۲۳۴۹' },
    { id: 'yazd', name: 'شعبه یزد', address: 'صفاییه، بلوار دانشگاه', phone: '۰۳۵-۹۱۰۰۲۳۴۹' },
];

export default function BranchSelector() {
    const [activeTab, setActiveTab] = useState('tabriz'); // پیش‌فرض تبریز فعال است (مثل عکس)

    const activeBranch = branches.find(b => b.id === activeTab);

    return (
        <section className="bg-gray-200 py-12 mt-20">
            <div className="container mx-auto px-4 text-center">
                <h3 className="text-xl font-bold text-slate-700 mb-2">شعب گاما در سراسر ایران</h3>
                <p className="text-sm text-slate-500 mb-8">نزدیک‌ترین شعبه به خودتان را پیدا کنید</p>

                {/* دکمه‌های تب */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {branches.map((branch) => (
                        <button
                            key={branch.id}
                            onClick={() => setActiveTab(branch.id)}
                            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${
                                activeTab === branch.id
                                    ? 'bg-[#FFD700] text-slate-900 scale-105' // استایل دکمه فعال (زرد)
                                    : 'bg-white text-slate-600 hover:bg-gray-50'
                            }`}
                        >
                            {branch.name}
                        </button>
                    ))}
                </div>

                {/* باکس اطلاعات آدرس */}
                {activeBranch && (
                    <div className="bg-gray-100 rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border border-white shadow-inner">
                        <div className="text-right">
                            <h4 className="font-bold text-lg text-slate-800 mb-2">{activeBranch.name}</h4>
                            <div className="flex items-start gap-2 text-slate-600 text-sm">
                                <span>📍</span>
                                <span>{activeBranch.address}</span>
                            </div>
                        </div>

                        <button className="bg-[#FFD700] hover:bg-[#F4C430] text-slate-900 font-bold px-8 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-md">
                            <span>📞</span>
                            <span dir="ltr">{activeBranch.phone}</span>
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}