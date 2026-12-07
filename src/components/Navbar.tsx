"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { ResumeModal } from "./ResumeModal";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["about", "skills", "projects", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-800/80 bg-[#0F172A]/85 shadow-lg shadow-slate-950/30 backdrop-blur-md"
            : "border-b border-transparent bg-[#0F172A]/60 backdrop-blur-sm"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8"
        >
          {/* Brand mark */}
          <a
            href="#"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 font-mono text-sm font-semibold text-[#38BDF8] transition-all duration-200 group-hover:border-[#38BDF8]/60 group-hover:shadow-[0_0_20px_-4px_rgba(56,189,248,0.45)]">
              {SITE_CONFIG.initials}
            </span>
            <span className="hidden font-mono text-sm font-medium tracking-tight text-slate-200 transition-colors group-hover:text-white sm:inline-block">
              arthur<span className="text-[#38BDF8]">.</span>osemeka
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#38BDF8]"
                      : "text-slate-300 hover:bg-slate-800/50 hover:text-slate-50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
                  )}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 font-mono text-xs font-medium text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#38BDF8]/20 hover:shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-800/80 bg-[#0F172A]/95 px-6 py-4 backdrop-blur-md md:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-[#38BDF8]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setResumeOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
