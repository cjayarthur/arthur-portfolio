import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import { ProjectThumbnail } from "./ProjectThumbnails";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
              02. Featured Projects
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Selected work &amp; frontend builds
            </h2>
            <p className="mt-3 text-base text-slate-400">
              A snapshot of responsive web interfaces and frontend applications
              built with modern React, Next.js, and TypeScript.
            </p>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:text-[#38BDF8]"
          >
            More on GitHub
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Responsive 3-card grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111C33]/75 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38BDF8]/40 hover:shadow-2xl hover:shadow-[#38BDF8]/10"
            >
              {/* Project Thumbnail Area */}
              <ProjectThumbnail
                variant={project.thumbnail}
                title={project.title}
              />

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#818CF8]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-100 transition-colors duration-200 group-hover:text-[#38BDF8]">
                  {project.title}
                </h3>

                {/* 2-line description */}
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-5 mb-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/75 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Footer Links */}
                <div className="mt-auto flex items-center gap-3 border-t border-slate-800/80 pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#38BDF8]/12 px-3.5 py-2 text-xs font-semibold text-[#38BDF8] ring-1 ring-[#38BDF8]/30 transition-all duration-200 hover:bg-[#38BDF8] hover:text-slate-950 hover:ring-[#38BDF8]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700/90 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-[#818CF8]/70 hover:bg-slate-800 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
