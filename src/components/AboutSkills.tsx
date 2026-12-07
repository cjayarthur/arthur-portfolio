import { Calendar, Code2, GraduationCap, MapPin, Wrench } from "lucide-react";
import { SITE_CONFIG, SKILL_CATEGORIES } from "@/data/portfolio";

export function AboutSkills() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
            01. About &amp; Skills
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Engineering clean interfaces with speed and clarity.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* About column */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-4 text-base leading-relaxed text-slate-400">
              <p>
                I&apos;m{" "}
                <span className="font-medium text-slate-100">
                  {SITE_CONFIG.name}
                </span>
                , a 3rd-year Software Engineering student at{" "}
                <span className="font-medium text-slate-100">
                  {SITE_CONFIG.university}
                </span>{" "}
                based in{" "}
                <span className="font-medium text-slate-100">
                  {SITE_CONFIG.location}
                </span>
                . I specialize in turning product designs and ideas into fast,
                responsive, and maintainable web applications.
              </p>
              <p>
                My focus sits at the intersection of solid engineering
                fundamentals and refined user experience—writing clean
                TypeScript, building reusable React component systems, and
                integrating REST APIs with careful attention to performance and
                accessibility.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4 transition-colors duration-200 hover:border-slate-700">
                <GraduationCap className="h-4 w-4 text-[#38BDF8]" />
                <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  University
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Nile University
                </p>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4 transition-colors duration-200 hover:border-slate-700">
                <MapPin className="h-4 w-4 text-[#818CF8]" />
                <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Based In
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Abuja, Nigeria
                </p>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4 transition-colors duration-200 hover:border-slate-700">
                <Calendar className="h-4 w-4 text-[#38BDF8]" />
                <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Availability
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  2027 SIWES
                </p>
              </div>
            </div>
          </div>

          {/* Skills column (explicitly anchored for #skills navbar link) */}
          <div id="skills" className="scroll-mt-24 space-y-5 lg:col-span-6">
            {SKILL_CATEGORIES.map((category) => {
              const isCyan = category.accent === "cyan";
              const Icon = isCyan ? Code2 : Wrench;

              return (
                <div
                  key={category.id}
                  className="rounded-2xl border border-slate-800/90 bg-[#111C33]/70 p-6 transition-all duration-300 hover:border-slate-700/90"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          isCyan
                            ? "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]"
                            : "border-[#818CF8]/30 bg-[#818CF8]/10 text-[#818CF8]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">
                          {category.label}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      {category.skills.length} skills
                    </span>
                  </div>

                  {/* Skill Badges */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 ${
                          isCyan
                            ? "hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8]"
                            : "hover:border-[#818CF8]/60 hover:bg-[#818CF8]/10 hover:text-[#818CF8]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCyan ? "bg-[#38BDF8]" : "bg-[#818CF8]"
                          }`}
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
