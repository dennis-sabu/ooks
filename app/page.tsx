import Hero from "@/components/hero/Hero";
import ScrollRevealSection from "@/components/hero/ScrollRevealSection";
import SkillsBento from "@/components/bento/SkillsBento";
import ProjectStack from "@/components/projects/ProjectStack";
import AITerminal from "@/components/ai/AITerminal";
import Footer from "@/components/footer/Footer";
import Navigation from "@/components/nav/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <ScrollRevealSection />
      <SkillsBento />
      <ProjectStack />
      <AITerminal />
      <Footer />
    </main>
  );
}
