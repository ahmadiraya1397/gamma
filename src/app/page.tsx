// filepath: src/app/page.tsx
import VideoSection from "@/components/VideoSection";
import ServicesGrid from "@/components/ServicesGrid";
import WhyGamma from "@/components/WhyGamma";
import Testimonials from "@/components/Testimonials";
import LanguageGrid from "@/components/LanguageGrid";
import CertificatesSlider from "@/components/CertificatesSlider";
import CityBranches from "@/components/CityBranches";
import ArticlesSection from "@/components/ArticlesSection";
import BranchSelector from "@/components/BranchSelector";

export default function Home() {
    return (
        // تغییر مهم: bg-gray-50 حذف شد و bg-background جایگزین شد
        <div className="space-y-4 pb-0 bg-background font-vazir transition-colors duration-300">

            {/* 1. Hero */}
            <section className="bg-card pb-8 pt-4 border-b border-border mb-8">
                <div className="container mx-auto px-4">
                    <h1 className="text-center text-xl md:text-3xl font-black text-foreground mb-6 mt-4">
                        راهنمای کامل آزمون زبان آلمانی OSD در موسسه گاما
                    </h1>
                    <div className="relative w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-card">
                        <img
                            src="https://www.gamafars.com/wp-content/uploads/2025/12/osd.jpg"
                            alt="راهنمای آزمون زبان آلمانی OSD"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </section>

            <VideoSection />
            <ServicesGrid />
            <WhyGamma />
            <Testimonials />
            <LanguageGrid />
            <CertificatesSlider />
            <CityBranches />
            <ArticlesSection />
            <BranchSelector />

        </div>
    );
}