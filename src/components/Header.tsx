// filepath: src/components/Header.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { title: "آموزشگاه زبان گاما", href: "/" },
        {
            title: "دوره های زبان",
            href: "#",
            hasDropdown: true,
            dropdownItems: ["آیلتس", "آلمانی", "ترکی استانبولی", "روسی", "فرانسه", "چینی", "ایتالیایی"]
        },
        { title: "برنامه کلاس ها", href: "#", hasDropdown: true, dropdownItems: ["حضوری", "آنلاین"] },
        { title: "اپلیکیشن گاما", href: "#" },
        { title: "تعیین سطح", href: "#" },
        { title: "نظرات", href: "#" },
        { title: "تماس با ما", href: "#" },
    ];

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-vazir border-b ${
                    isScrolled
                        ? "bg-background/90 backdrop-blur-md shadow-md py-2 border-border"
                        : "bg-card py-4 border-transparent"
                }`}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">

                    {/* دکمه‌ها (سمت چپ) */}
                    <div className="flex items-center gap-3 order-3 lg:order-1">
                        <ThemeSwitcher />
                        <Link href="#" className="hidden lg:flex bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded-full shadow-md hover:opacity-90 transition-all">
                            ورود به پرتال
                        </Link>
                        <button className="lg:hidden p-2 text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                    </div>

                    {/* منوی اصلی (وسط) */}
                    <nav className="hidden lg:flex items-center gap-6 order-2" dir="rtl">
                        {navItems.map((item, index) => (
                            <div key={index} className="relative group">
                                <Link href={item.href} className="flex items-center gap-1 text-sm font-bold text-foreground/80 hover:text-primary transition-colors py-2">
                                    {item.title}
                                    {item.hasDropdown && <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>}
                                </Link>
                                {item.hasDropdown && (
                                    <div className="absolute top-full right-0 w-48 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                        <div className="bg-primary rounded-xl shadow-xl overflow-hidden py-1 border border-primary/20">
                                            {item.dropdownItems?.map((sub, idx) => (
                                                <Link key={idx} href="#" className="block px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-white/20 text-right">
                                                    {sub}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* لوگو (سمت راست) */}
                    <div className="flex items-center gap-2 order-1 lg:order-3">
                        <Link href="/" className="flex flex-col items-end group">
                            <span className="font-black text-xl text-foreground">زبان گاما</span>
                            <span className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase group-hover:text-primary transition-colors">Gama Inst</span>
                        </Link>
                    </div>
                </div>

                {/* منوی موبایل */}
                <div className={`fixed inset-y-0 right-0 w-64 bg-card border-l border-border shadow-2xl transform transition-transform duration-300 z-50 lg:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
                    <div className="p-4 flex justify-between items-center border-b border-border">
                        <span className="font-bold text-foreground">منوی دسترسی</span>
                        <button onClick={() => setIsMobileMenuOpen(false)} className="text-muted-foreground">✕</button>
                    </div>
                    <div className="p-4 space-y-1">
                        {navItems.map((item, index) => (
                            <Link key={index} href={item.href} className="block py-3 px-2 text-foreground font-bold hover:bg-secondary rounded-lg">
                                {item.title}
                            </Link>
                        ))}
                    </div>
                </div>
                {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}
            </header>
            <div className="h-20 bg-background transition-colors duration-300"></div>
        </>
    );
}