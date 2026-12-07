"use client";

import { useEffect } from "react";
import { FileText, Mail, MapPin, Printer, X } from "lucide-react";
import { PROJECTS, SITE_CONFIG, SKILL_CATEGORIES } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0F172A]/95 px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="truncate text-sm font-semibold text-slate-100"
              >
                {SITE_CONFIG.name} — Resume
              </h2>
              <p className="truncate font-mono text-xs text-slate-400">
                2027 SIWES / Internship CV
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Print / </span>Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-slate-800 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800/70 hover:text-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="space-y-6 p-6 text-sm text-slate-300">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-50">
                {SITE_CONFIG.name}
              </h3>
              <p className="mt-0.5 text-[#38BDF8]">
                {SITE_CONFIG.role} · 3rd-Year Software Engineering Student
              </p>
            </div>
            <div className="space-y-1 font-mono text-xs text-slate-400 sm:text-right">
              <div className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-[#818CF8]" />
                {SITE_CONFIG.location}
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-slate-100"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Education
            </h4>
            <div className="mt-2.5 flex flex-col justify-between gap-1 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold text-slate-100">
                  {SITE_CONFIG.university}
                </p>
                <p className="text-slate-400">{SITE_CONFIG.degree}</p>
              </div>
              <span className="font-mono text-xs text-[#818CF8]">
                Abuja, Nigeria · Expected 2028
              </span>
            </div>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Technical Skills
            </h4>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3.5"
                >
                  <p className="text-xs font-semibold text-slate-200">
                    {category.label}
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-400">
                    {category.skills.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Selected Projects
            </h4>
            <div className="mt-2.5 space-y-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-100">
                      {project.title}
                    </p>
                    <span className="font-mono text-[11px] text-slate-400">
                      {project.techStack.join(", ")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
