// filepath: src/components/ThemeSwitcher.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";

export default function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true);
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!mounted) return null;

    const colors = [
        { name: 'طلایی', value: 'gold', color: '#FFD700' },
        { name: 'آبی', value: 'blue', color: '#3b82f6' },
        { name: 'سبز', value: 'green', color: '#22c55e' },
        { name: 'بنفش', value: 'purple', color: '#a855f7' },
        { name: 'قرمز', value: 'rose', color: '#f43f5e' },
    ];

    return (
        <div className="relative" ref={dropdownRef}>

            {/* دکمه ماشه (Trigger) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-secondary/50 hover:bg-secondary text-foreground transition-all border border-transparent hover:border-border"
                title="تنظیمات ظاهر"
            >
                {/* آیکون ترکیبی خورشید/رنگ */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            </button>

            {/* منوی بازشونده */}
            {isOpen && (
                <div className="absolute top-full left-0 mt-3 w-60 bg-background/95 backdrop-blur-xl border border-border p-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 z-50">

                    {/* بخش ۱: شب و روز */}
                    <div className="mb-4">
                        <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">حالت نمایش</h4>
                        <div className="flex bg-secondary/50 p-1 rounded-lg">
                            <button onClick={() => setTheme('light')} className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-[11px] font-bold transition-all ${theme === 'light' || theme === 'gold' || theme === 'blue' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                                ☀️ روز
                            </button>
                            <button onClick={() => setTheme('dark')} className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-[11px] font-bold transition-all ${theme === 'dark' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                                🌙 شب
                            </button>
                        </div>
                    </div>

                    {/* بخش ۲: رنگ‌بندی */}
                    <div>
                        <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">رنگ قالب</h4>
                        <div className="flex justify-between gap-2">
                            {colors.map((c) => (
                                <button
                                    key={c.value}
                                    onClick={() => setTheme(c.value)}
                                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${theme === c.value ? 'border-foreground scale-110 ring-2 ring-primary/20 ring-offset-2 ring-offset-background' : 'border-transparent hover:scale-110'}`}
                                    style={{ backgroundColor: c.color }}
                                >
                                    {theme === c.value && <span className="text-white text-[10px] drop-shadow">✓</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}