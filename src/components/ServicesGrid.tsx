// filepath: src/components/ServicesGrid.tsx
export default function ServicesGrid() {
    const mainServices = [
        { title: "تعیین سطح", href: "#" },
        { title: "دانلود اپلیکیشن", href: "#" },
    ];

    const subServices = [
        { title: "آموزش رایگان زبان", href: "#" },
        { title: "تماس و مشاوره", href: "#" },
        { title: "شعب گاما", href: "#" },
        { title: "کارنامه زبان آموزان", href: "#" },
    ];

    return (
        <section className="container mx-auto px-4 mb-16">
            <h3 className="text-center font-bold text-xl mb-6 text-slate-800">خدمات آموزشی گاما</h3>

            {/* ردیف اول: دو دکمه بزرگ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 max-w-4xl mx-auto">
                {mainServices.map((item, idx) => (
                    <a key={idx} href={item.href} className="bg-[#FFD700] hover:bg-[#F4C430] text-blue-900 font-bold text-lg py-4 rounded-xl text-center shadow-sm transition-colors border-b-4 border-[#E5C100]">
                        {item.title}
                    </a>
                ))}
            </div>

            {/* ردیف دوم: چهار دکمه کوچک */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {subServices.map((item, idx) => (
                    <a key={idx} href={item.href} className="bg-[#FFD700] hover:bg-[#F4C430] text-blue-900 font-bold text-sm md:text-base py-3 rounded-xl text-center shadow-sm transition-colors border-b-4 border-[#E5C100]">
                        {item.title}
                    </a>
                ))}
            </div>
        </section>
    );
}