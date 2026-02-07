// filepath: src/components/VideoSection.tsx
import Image from "next/image";

export default function VideoSection() {
    return (
        <section className="container mx-auto px-4 mt-12 mb-12">
            <div className="relative w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white group cursor-pointer">
                {/* تصویر کاور ویدیو */}
                <div className="relative aspect-video bg-slate-900">
                    {/* فعلا این عکس رو گذاشتم، بعدا عکس خودت رو بذار */}
                    <img
                        src="https://img.freepik.com/free-photo/happy-student-with-graduation-hat-diploma_23-2148522170.jpg"
                        alt="معرفی گاما"
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                    />

                    {/* متن روی ویدیو */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
                        <h3 className="text-4xl md:text-6xl font-black mb-4 drop-shadow-lg shadow-black">چرا گاما؟</h3>

                        {/* دکمه Play */}
                        <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center pl-1 text-black shadow-lg group-hover:scale-110 transition-transform">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}