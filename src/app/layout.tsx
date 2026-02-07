// filepath: src/app/layout.tsx
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
// نکته: ایمپورت ThemeSwitcher رو حذف کردیم چون الان توی Header.tsx هست

const vazir = Vazirmatn({
    subsets: ["arabic", "latin"],
    variable: "--font-vazir",
    display: "swap",
});

export const metadata: Metadata = {
    title: "موسسه گاما | بزرگترین مرکز آموزش زبان و مهاجرت",
    description: "دپارتمان‌های تخصصی آیلتس، آلمانی، ترکی استانبولی و مهاجرت تحصیلی و کاری.",
    icons: {
        icon: "/favicon.ico",
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl" className={vazir.variable} suppressHydrationWarning>
        <body className="bg-background text-foreground antialiased font-vazir min-h-screen flex flex-col transition-colors duration-300">

        {/* فعال‌سازی سیستم مدیریت تم */}
        <ThemeProvider
            attribute="data-theme"
            defaultTheme="gold"
            enableSystem={false}
            themes={['light', 'dark', 'gold', 'blue', 'green', 'purple', 'rose']}
        >

            {/* ۱. منوی بالای سایت (که دکمه تم هم داخلش هست) */}
            <Header />

            {/* ۲. محتوای اصلی */}
            {/* فاصله از بالا (pt-24) رو تنظیم کردم که زیر هدرِ جدید نره */}
            <main className="flex-grow container mx-auto px-4 py-8 pt-28">
                {children}
            </main>

            {/* ۳. فوتر سایت */}
            <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8 mt-20">
                <div className="container mx-auto px-4">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                        {/* ستون اول: درباره گاما */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">G</div>
                                <h3 className="text-2xl font-bold text-white">موسسه گاما</h3>
                            </div>
                            <p className="leading-relaxed mb-6 text-sm text-slate-400">
                                موسسه گاما با بیش از ۱۰ سال سابقه درخشان، تخصصی‌ترین دوره‌های آمادگی آزمون‌های بین‌المللی (IELTS, Goethe, Tömer) را برگزار می‌کند.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">📸</a>
                                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">✈️</a>
                                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">💬</a>
                            </div>
                        </div>

                        {/* ستون دوم */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6 border-r-4 border-primary pr-3">دپارتمان‌های آموزشی</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">آموزش زبان آلمانی (A1-B2)</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">آیلتس تخصصی (IELTS)</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">ترکی استانبولی (Tömer)</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">زبان روسی (Padfak)</a></li>
                            </ul>
                        </div>

                        {/* ستون سوم */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6 border-r-4 border-primary pr-3">خدمات الکترونیک</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">تعیین سطح آنلاین رایگان</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">ثبت‌نام در کلاس‌ها</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">مشاهده کارنامه و نمرات</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">دانلود کتاب‌های آموزشی</a></li>
                            </ul>
                        </div>

                        {/* ستون چهارم: تماس */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6 border-r-4 border-primary pr-3">ارتباط با گاما</h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <span className="text-primary mt-1">📍</span>
                                    <span>
                                                <strong className="block text-white mb-1">دفتر مرکزی (تهران):</strong>
                                                میرداماد، جنب پمپ بنزین، پلاک ۱۷۷
                                            </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-primary mt-1">📍</span>
                                    <span>
                                                <strong className="block text-white mb-1">دفتر مرکزی (شیراز):</strong>
                                                خلدبرین، روبروی پارک، نبش کوچه ۱۸
                                            </span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="text-primary">📞</span>
                                    <span dir="ltr" className="text-lg font-bold hover:text-primary cursor-pointer transition-colors">021-91002349</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* کپی‌رایت */}
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                        <p>© ۲۰۲۶ تمامی حقوق برای <span className="text-primary font-bold">موسسه گاما</span> محفوظ است.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white transition-colors">قوانین</a>
                            <a href="#" className="hover:text-white transition-colors">حریم خصوصی</a>
                            <span className="text-slate-600">طراحی با ❤️ توسط فاطمه</span>
                        </div>
                    </div>
                </div>
            </footer>

        </ThemeProvider>
        </body>
        </html>
    );
}