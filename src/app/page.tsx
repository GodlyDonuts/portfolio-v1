import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />

      <div className="relative z-10">
        <HeroSection />
        <FeaturedProjects />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
