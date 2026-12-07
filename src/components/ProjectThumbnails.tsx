import type { ThumbnailVariant } from "@/data/portfolio";

interface ProjectThumbnailProps {
  variant: ThumbnailVariant;
  title: string;
}

export function ProjectThumbnail({ variant, title }: ProjectThumbnailProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-slate-800/80 bg-[#0B1222]"
      aria-label={`${title} interface preview`}
    >
      {/* Subtle ambient accent lighting */}
      <div
        className={`pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90 ${
          variant === "campus"
            ? "bg-[#38BDF8]/20 opacity-60"
            : variant === "analytics"
              ? "bg-[#818CF8]/25 opacity-60"
              : "bg-cyan-400/20 opacity-55"
        }`}
      />
      <div
        className={`pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-80 ${
          variant === "analytics"
            ? "bg-[#38BDF8]/20 opacity-50"
            : "bg-[#818CF8]/20 opacity-45"
        }`}
      />

      {/* Minimal browser mockup frame */}
      <div className="relative flex h-full w-full flex-col p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-700/60 bg-[#0F172A]/95 shadow-2xl shadow-black/50">
          {/* Top chrome bar */}
          <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/80 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-600/80" />
              <span className="h-2 w-2 rounded-full bg-slate-600/80" />
              <span className="h-2 w-2 rounded-full bg-slate-600/80" />
            </div>
            <div className="h-2.5 w-24 rounded-full bg-slate-800/90" />
            <div className="h-2 w-6 rounded-full bg-slate-800/70" />
          </div>

          {/* Variant-specific UI preview */}
          {variant === "campus" && <CampusPreview />}
          {variant === "analytics" && <AnalyticsPreview />}
          {variant === "finance" && <FinancePreview />}
        </div>
      </div>
    </div>
  );
}

function CampusPreview() {
  return (
    <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
      {/* Sidebar */}
      <div className="col-span-3 flex flex-col gap-2 rounded-lg border border-slate-800/80 bg-slate-900/60 p-2">
        <div className="h-2.5 w-10 rounded bg-[#38BDF8]/50" />
        <div className="mt-1 space-y-1.5">
          <div className="h-2 w-full rounded bg-slate-700/70" />
          <div className="h-2 w-4/5 rounded bg-slate-800" />
          <div className="h-2 w-3/4 rounded bg-slate-800" />
        </div>
        <div className="mt-auto rounded-md bg-[#38BDF8]/10 p-1.5">
          <div className="font-mono text-[8px] text-[#38BDF8]">CGPA</div>
          <div className="font-mono text-[11px] font-semibold text-slate-100">
            4.72
          </div>
        </div>
      </div>

      {/* Main area */}
      <div className="col-span-9 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/50 px-2.5 py-2">
          <div className="space-y-1">
            <div className="font-mono text-[8px] uppercase tracking-wider text-[#38BDF8]">
              300L · Software Eng
            </div>
            <div className="h-2 w-24 rounded bg-slate-300/80" />
          </div>
          <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[8px] text-[#38BDF8]">
            6 Courses
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2">
          <div className="flex flex-col justify-between rounded-lg border border-slate-800/80 bg-slate-900/50 p-2">
            <div className="flex items-center justify-between">
              <span className="h-2 w-10 rounded bg-[#818CF8]/70" />
              <span className="font-mono text-[8px] text-slate-400">09:00</span>
            </div>
            <div className="space-y-1">
              <div className="h-2 w-4/5 rounded bg-slate-300/70" />
              <div className="h-1.5 w-3/5 rounded bg-slate-700" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-slate-800/80 bg-slate-900/50 p-2">
            <div className="flex items-center justify-between">
              <span className="h-2 w-10 rounded bg-[#38BDF8]/70" />
              <span className="font-mono text-[8px] text-slate-400">11:30</span>
            </div>
            <div className="space-y-1">
              <div className="h-2 w-3/4 rounded bg-slate-300/70" />
              <div className="h-1.5 w-1/2 rounded bg-slate-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  const bars = [38, 56, 48, 72, 64, 88, 76, 94];

  return (
    <div className="flex flex-1 flex-col gap-2.5 p-3">
      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "MRR", val: "$24.8k", delta: "+14%" },
          { label: "ACTIVE", val: "3,412", delta: "+8.2%" },
          { label: "LATENCY", val: "42ms", delta: "-18%" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] text-slate-500">
                {kpi.label}
              </span>
              <span className="font-mono text-[7px] text-[#38BDF8]">
                {kpi.delta}
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] font-semibold text-slate-100">
              {kpi.val}
            </div>
          </div>
        ))}
      </div>

      {/* Bar chart area */}
      <div className="flex flex-1 flex-col justify-end rounded-lg border border-slate-800/80 bg-slate-900/50 px-3 pt-2 pb-2">
        <div className="mb-2 flex items-center justify-between">
          <div className="h-1.5 w-16 rounded bg-slate-600/70" />
          <div className="flex gap-1.5">
            <span className="h-1.5 w-5 rounded bg-[#38BDF8]/60" />
            <span className="h-1.5 w-5 rounded bg-[#818CF8]/60" />
          </div>
        </div>
        <div className="flex h-14 items-end justify-between gap-1.5">
          {bars.map((height, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#818CF8]/65 to-[#38BDF8]/90"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FinancePreview() {
  return (
    <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
      {/* Left balance card */}
      <div className="col-span-6 flex flex-col justify-between rounded-lg border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/12 via-slate-900/80 to-[#818CF8]/15 p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-wider text-slate-400">
            Monthly Budget
          </span>
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
        </div>
        <div>
          <div className="font-mono text-sm font-semibold text-slate-50">
            ₦185,400
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
          </div>
        </div>
      </div>

      {/* Right category list */}
      <div className="col-span-6 flex flex-col justify-between gap-1.5">
        {[
          { color: "bg-[#38BDF8]", w: "w-3/4", amt: "62%" },
          { color: "bg-[#818CF8]", w: "w-1/2", amt: "24%" },
          { color: "bg-slate-400", w: "w-2/5", amt: "14%" },
        ].map((row, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 rounded-lg border border-slate-800/80 bg-slate-900/60 px-2 py-1.5"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${row.color}`} />
            <div className="flex-1 space-y-1">
              <div className={`h-1.5 ${row.w} rounded bg-slate-300/75`} />
              <div className="h-1 w-1/3 rounded bg-slate-700" />
            </div>
            <span className="font-mono text-[8px] text-slate-400">
              {row.amt}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
