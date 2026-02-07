// filepath: src/components/CityBranches.tsx
import React from 'react';

const cities = [
    { name: "آموزشگاه زبان تهران", image: "https://media.hamshahrionline.ir/d/2021/04/17/3/4528994.jpg" }, // برج آزادی
    { name: "آموزشگاه زبان شیراز", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Hafezieh_Mausoleum.jpg/1200px-Hafezieh_Mausoleum.jpg" }, // حافظیه
    { name: "آموزشگاه زبان اصفهان", image: "https://cdn.alibaba.ir/ost/mag/wp-content/uploads/2020/02/Khajou-Bridge-Isfahan-Iran-Cover.jpg" }, // پل خواجو
    { name: "آموزشگاه زبان مشهد", image: "https://api.snapp.ir/blog/wp-content/uploads/2023/07/shz-emam-reza-shrine-mashhad-iran-02-scaled.jpg" }, // حرم
    { name: "آموزشگاه زبان تبریز", image: "https://kojaro.com/wp-content/uploads/2022/07/shahgoli-tabriz-1.jpg" }, // ائل گلی
    { name: "آموزشگاه زبان بوشهر", image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Bushehr_old_city.jpg" }, // بافت قدیم
];

export default function CityBranches() {
    return (
        <section className="container mx-auto px-4 mb-20">
            <h3 className="text-right text-xl font-bold text-slate-700 mb-6 border-b border-gray-200 pb-2">
                گاما در شهرهای ایران
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {cities.map((city, idx) => (
                    <div key={idx} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                        <div className="h-32 overflow-hidden">
                            <img
                                src={city.image}
                                alt={city.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-3 text-center">
                            <h4 className="text-xs md:text-sm font-bold text-slate-700">{city.name}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}