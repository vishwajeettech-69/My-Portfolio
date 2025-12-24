import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import BrandsSection from "@/components/BrandsSection";
import CreatorsSection from "@/components/CreatorsSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import TechParticles from "@/components/TechParticles";
import GlowingOrb from "@/components/GlowingOrb";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Tech background elements */}
      <TechParticles />
      <GlowingOrb className="top-1/4 -left-32" size="lg" color="primary" />
      <GlowingOrb className="top-1/2 -right-32" size="md" color="accent" />
      <GlowingOrb className="bottom-1/4 left-1/4" size="sm" color="primary" />
      
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <BrandsSection />
        <CreatorsSection />
        <ServicesSection />
        <PortfolioSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
