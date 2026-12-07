import { ArrowRight, Mail, MapPin, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-7">
            {/* Status & Location pill */}
            <div className="animate-fade-up inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
              </span>
              <span className="font-mono text-xs text-slate-200">
                {SITE_CONFIG.availability}
              </span>
              <span className="hidden text-slate-700 sm:inline">•</span>
              <span className="hidden items-center gap-1 font-mono text-xs text-slate-400 sm:inline-flex">
                <MapPin className="h-3 w-3 text-[#818CF8]" />
                {SITE_CONFIG.location}
              </span>
            </div>

            {/* Name */}
            <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.name}
            </h1>

            {/* Headline */}
            <p className="animate-fade-up-delay-1 mt-4 text-xl font-medium tracking-tight text-slate-200 sm:text-2xl lg:text-[1.65rem] lg:leading-snug">
              <span className="bg-gradient-to-r from-[#38BDF8] via-sky-300 to-[#818CF8] bg-clip-text text-transparent">
                Frontend Developer
              </span>{" "}
              building fast, responsive web applications
            </p>

            {/* Concise 2-line bio */}
            <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              3rd-year Software Engineering student at{" "}
              <span className="text-slate-200">Nile University of Nigeria</span>{" "}
              crafting accessible, high-performance interfaces with modern web
              technologies. Currently open to{" "}
              <span className="text-slate-200">
                2027 SIWES &amp; Frontend Internships
              </span>
              .
            </p>

            {/* Two CTA buttons */}
            <div className="animate-fade-up-delay-2 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-[#38BDF8]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-300 hover:shadow-[#38BDF8]/35"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#818CF8]/70 hover:bg-slate-800/80 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#818CF8] transition-transform duration-200 group-hover:scale-105" />
                Contact Me
              </a>
            </div>
          </div>

          {/* Right developer profile card */}
          <div className="animate-fade-up-delay-2 lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-800/90 bg-[#111C33]/90 p-1 shadow-2xl shadow-slate-950/60 backdrop-blur-sm">
              {/* Subtle top border shimmer */}
              <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent" />

              <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-[#0B1222]">
                {/* Window bar */}
                <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>developer.config.ts</span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#38BDF8]/80" />
                </div>

                {/* Code body */}
                <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                  <div className="text-slate-500">
                    {"// Profile snapshot"}
                  </div>
                  <div>
                    <span className="text-[#818CF8]">const</span>{" "}
                    <span className="text-[#38BDF8]">arthur</span>{" "}
                    <span className="text-slate-400">=</span>{" "}
                    <span className="text-slate-300">{"{"}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">role:</span>{" "}
                    <span className="text-emerald-300">
                      &quot;Frontend Developer&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">degree:</span>{" "}
                    <span className="text-emerald-300">
                      &quot;Software Engineering (300L)&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">university:</span>{" "}
                    <span className="text-emerald-300">
                      &quot;Nile University of Nigeria&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">location:</span>{" "}
                    <span className="text-emerald-300">
                      &quot;Abuja, Nigeria&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">stack:</span>{" "}
                    <span className="text-slate-300">[</span>
                    <span className="text-sky-300">&quot;Next.js&quot;</span>
                    <span className="text-slate-500">, </span>
                    <span className="text-sky-300">&quot;React&quot;</span>
                    <span className="text-slate-500">, </span>
                    <span className="text-sky-300">&quot;TS&quot;</span>
                    <span className="text-slate-300">]</span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">siwes2027:</span>{" "}
                    <span className="text-[#38BDF8]">true</span>
                  </div>
                  <div>
                    <span className="text-slate-300">{"}"}</span>{" "}
                    <span className="text-[#818CF8]">as const</span>
                    <span className="text-slate-500">;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
