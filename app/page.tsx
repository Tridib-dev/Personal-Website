import Navigation from "@/components/layout/Navigation"
import AboutSection from "@/components/about/AboutSection";
import WorkSection from "@/components/work/WorkSection";
import SkillsSection from "@/components/skills/SkillSection";
import Footer from "@/components/footer/Footer";
import ScrollOutro from "@/components/footer/ScrollOutro";
import ZoomHero from "@/components/hero/ZoomHero";
import VideoShowcase from "@/components/work/VideoShowcase";



export default function Home() {
  return (
    <div className="home-page flex min-h-dvh flex-col paper-desk">
      <main className="flex-1">
        <Navigation />
        <ZoomHero />
        <AboutSection />
        <VideoShowcase />
        <WorkSection />
        <SkillsSection />
      </main>
      <Footer />
      <ScrollOutro />
    </div> 
  );
}
