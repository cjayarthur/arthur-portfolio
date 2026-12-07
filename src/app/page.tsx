import { AboutSkills } from "@/components/AboutSkills";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0F172A] text-slate-100">
      {/* Subtle ambient background glows + dot-grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
      >
        <div className="bg-dot-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_60%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#38BDF8]/10 blur-[120px]" />
        <div className="absolute top-32 right-0 h-[26rem] w-[26rem] rounded-full bg-[#818CF8]/10 blur-[130px]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutSkills />
          <Projects />
          <ContactFooter />
        </main>
      </div>
    </div>
  );
}
