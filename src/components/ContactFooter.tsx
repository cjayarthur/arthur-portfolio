"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Copy, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
    setError(null);
  };

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 border-t border-slate-800/70 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Info Column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
                  03. Contact
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                  Let&apos;s build something together.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-400">
                  I&apos;m currently exploring{" "}
                  <span className="text-slate-200">
                    2027 SIWES placements, frontend internships
                  </span>
                  , and collaborative web projects. Reach out directly by email
                  or drop a quick note using the form.
                </p>

                {/* Direct Email Card */}
                <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#111C33]/75 p-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Direct Email
                  </span>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-100 transition-colors hover:text-[#38BDF8] sm:text-base"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-sm">
                        {SITE_CONFIG.email}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-300 transition-all duration-200 hover:border-[#38BDF8]/50 hover:text-[#38BDF8] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Social Icon Links */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arthur Osemeka on GitHub"
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:bg-slate-800/80 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#38BDF8]" />
                    GitHub
                  </a>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Arthur Osemeka on LinkedIn"
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#818CF8]/60 hover:bg-slate-800/80 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#818CF8]" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800/90 bg-[#111C33]/75 p-6 shadow-xl shadow-slate-950/40 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-start justify-center py-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                      <Check className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-slate-50">
                      Message ready to send
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                      Thanks for reaching out,{" "}
                      <span className="font-medium text-slate-200">{name}</span>
                      . Your note has been captured locally—you can also open it
                      directly in your email app to send straight to{" "}
                      <span className="font-mono text-[#38BDF8]">
                        {SITE_CONFIG.email}
                      </span>
                      .
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                          `Portfolio inquiry from ${name}`
                        )}&body=${encodeURIComponent(
                          `${message}\n\nFrom: ${name} (${email})`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                      >
                        <Mail className="h-4 w-4" />
                        Open in Mail App
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs font-medium text-slate-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#0B1222] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs font-medium text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@company.com"
                          className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#0B1222] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hi Arthur, I'd love to discuss a 2027 SIWES role or frontend project..."
                        className="mt-2 w-full resize-none rounded-xl border border-slate-700/80 bg-[#0B1222] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20 focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-rose-400">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="font-mono text-xs text-slate-500">
                        Typically replies within 24 hours.
                      </p>
                      <button
                        type="submit"
                        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-[#38BDF8]/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                      >
                        Send Message
                        <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#0B1222]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row lg:px-8">
          <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
            <p className="text-sm font-medium text-slate-300">
              {SITE_CONFIG.name}
            </p>
            <p className="font-mono text-xs text-slate-500">
              Built with Next.js, TypeScript &amp; Tailwind CSS ·{" "}
              {SITE_CONFIG.location}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Arthur Osemeka"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-[#818CF8]/40 hover:text-[#818CF8]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
