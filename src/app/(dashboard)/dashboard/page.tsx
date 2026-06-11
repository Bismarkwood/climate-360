"use client";

import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Shield,
  Activity,
  Wallet,
  Building2,
  Droplets,
  Database,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Zap,
  Sparkles,
  MapPin,
} from "lucide-react";
import {
  ExposureTrendChart,
  PhysicalRiskDonut,
  SectorBarChart,
  ReadinessGauge,
  Sparkline,
} from "./charts";

const KPI_CARDS = [
  { label: "Total Portfolio Assessed", value: "GHS 2.48B", sub: "94% of active facilities", trend: "+2.1%", up: true, icon: Wallet, tone: "blue", spark: "#2563eb" },
  { label: "High-Risk Exposure", value: "GHS 384.6M", sub: "15.5% of portfolio", trend: "+6.8%", up: true, icon: AlertTriangle, tone: "red", spark: "#ef4444" },
  { label: "Collateral at Risk", value: "GHS 211.4M", sub: "Properties, farms, plants", trend: "+4.3%", up: true, icon: Building2, tone: "amber", spark: "#f59e0b" },
  { label: "Data Quality Score", value: "86%", sub: "1,240 records flagged", trend: "+2.0%", up: true, icon: Database, tone: "emerald", spark: "#10b981" },
];

const TONE_STYLES: Record<string, { bg: string; icon: string }> = {
  blue: { bg: "bg-blue-50 dark:bg-blue-950/30", icon: "text-blue-600 dark:text-blue-400" },
  red: { bg: "bg-red-50 dark:bg-red-950/30", icon: "text-red-600 dark:text-red-400" },
  amber: { bg: "bg-amber-50 dark:bg-amber-950/30", icon: "text-amber-600 dark:text-amber-400" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/30", icon: "text-emerald-600 dark:text-emerald-400" },
};

const GEO_TABLE = [
  { district: "Accra Metro", hazard: "Flood", exposure: "GHS 42.7M", facilities: "328", risk: "High" },
  { district: "Tema", hazard: "Coastal/Flood", exposure: "GHS 38.5M", facilities: "212", risk: "High" },
  { district: "Tamale", hazard: "Drought", exposure: "GHS 31.2M", facilities: "185", risk: "High" },
  { district: "Kumasi Metro", hazard: "Flood/Heat", exposure: "GHS 29.6M", facilities: "245", risk: "Moderate" },
  { district: "Sekondi-Takoradi", hazard: "Coastal", exposure: "GHS 22.4M", facilities: "96", risk: "Moderate" },
];

const SCENARIOS = [
  { name: "Severe Flood Event", value: "GHS 172.4M", level: "High" },
  { name: "Drought Year", value: "GHS 96.8M", level: "High" },
  { name: "Delayed Transition", value: "GHS 146.8M", level: "Moderate" },
  { name: "Hot-House World", value: "GHS 312.5M", level: "Critical" },
];

const READINESS = [
  { area: "Governance Evidence", pct: 80 },
  { area: "Physical Risk Exposure", pct: 88 },
  { area: "Transition Risk Exposure", pct: 64 },
  { area: "Scenario Analysis", pct: 55 },
  { area: "Transition Plan", pct: 42 },
];

const DATA_GAPS = [
  { gap: "Missing borrower location", count: "1,240", severity: "High" },
  { gap: "Missing collateral coordinates", count: "680", severity: "High" },
  { gap: "Missing insurance status", count: "2,180", severity: "Moderate" },
  { gap: "Unmatched collateral records", count: "96", severity: "High" },
];

const ACTIONS = [
  { priority: "Critical", task: "Review flood-exposed collateral above GHS 10M", owner: "Collateral Officer", due: "3 days" },
  { priority: "High", task: "Complete transition-risk analysis for mining", owner: "ESG Officer", due: "5 days" },
  { priority: "High", task: "Fix coordinates for 680 collateral records", owner: "Data Officer", due: "7 days" },
  { priority: "Medium", task: "Prepare Q2 BOG climate-risk update", owner: "Compliance Officer", due: "12 days" },
];

function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, { dot: string; text: string; bg: string; ring: string }> = {
    Critical: { dot: "bg-red-500", text: "text-red-700 dark:text-red-300", bg: "bg-red-50 dark:bg-red-950/30", ring: "ring-red-200/60 dark:ring-red-800/40" },
    High: { dot: "bg-rose-500", text: "text-rose-700 dark:text-rose-300", bg: "bg-rose-50 dark:bg-rose-950/30", ring: "ring-rose-200/60 dark:ring-rose-800/40" },
    Moderate: { dot: "bg-amber-500", text: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50 dark:bg-amber-950/30", ring: "ring-amber-200/60 dark:ring-amber-800/40" },
    Low: { dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-300", bg: "bg-emerald-50 dark:bg-emerald-950/30", ring: "ring-emerald-200/60 dark:ring-emerald-800/40" },
    Elevated: { dot: "bg-amber-500", text: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50 dark:bg-amber-950/30", ring: "ring-amber-200/60 dark:ring-amber-800/40" },
  };
  const s = styles[level] || styles.Moderate;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium pl-1.5 pr-2 py-[3px] rounded-md ring-1 ${s.bg} ${s.text} ${s.ring}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {level}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      {/* Executive Status Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] p-5 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs>
              <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="200" height="200" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="text-[11px] font-medium text-blue-200">Climate Risk Status</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium pl-1.5 pr-2 py-[3px] rounded-md bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                Elevated
              </span>
            </div>
            <p className="text-[13px] text-blue-100/80 max-w-2xl leading-relaxed">
              Significant flood and drought exposure detected across agriculture, real estate, and SME portfolios. Review high-risk districts and collateral concentration.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-xl font-bold">GHS 384.6M</p>
              <p className="text-[11px] text-blue-200">High-Risk Exposure</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-right">
              <p className="text-xl font-bold text-amber-300">12 days</p>
              <p className="text-[11px] text-blue-200">BOG Report Due</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          const tone = TONE_STYLES[card.tone];
          return (
            <div
              key={card.label}
              className="group relative rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-none hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
            >
              <div className="p-5 pb-2">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone.bg}`}>
                      <Icon className={`h-[18px] w-[18px] ${tone.icon}`} strokeWidth={1.8} />
                    </div>
                    <p className="text-[12px] font-medium text-[#64748b] dark:text-slate-400 leading-tight max-w-[110px]">
                      {card.label}
                    </p>
                  </div>
                  <span className={`text-[11px] font-semibold flex items-center gap-0.5 px-1.5 py-0.5 rounded-md ${
                    card.tone === "red" ? "text-red-600 bg-red-50 dark:bg-red-950/30" : "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30"
                  }`}>
                    {card.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {card.trend}
                  </span>
                </div>
                <p className="text-[26px] font-bold text-[#0f172a] dark:text-white tracking-tight leading-none">{card.value}</p>
                <p className="text-[11px] text-[#94a3b8] mt-1.5">{card.sub}</p>
              </div>
              {/* Sparkline */}
              <div className="h-10 -mt-1 opacity-80 group-hover:opacity-100 transition-opacity">
                <Sparkline trend={card.up ? "up" : "down"} color={card.spark} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row: Exposure trend (wide) + Physical donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Climate Risk Exposure Trend</h3>
              <p className="text-[11px] text-[#94a3b8] mt-0.5">Physical vs transition risk over time (GHS millions)</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                <span className="text-[11px] text-[#64748b]">Physical</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-[#64748b]">Transition</span>
              </div>
            </div>
          </div>
          <ExposureTrendChart />
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Droplets className="h-4 w-4 text-blue-500" strokeWidth={1.8} />
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Physical Risk Split</h3>
          </div>
          <PhysicalRiskDonut />
        </div>
      </div>

      {/* Sector chart + Geographic table */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">High-Risk by Sector</h3>
            <span className="text-[11px] text-[#94a3b8]">GHS M</span>
          </div>
          <SectorBarChart />
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#94a3b8]" strokeWidth={1.8} />
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Top High-Risk Locations</h3>
            </div>
            <button className="text-[11px] font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View map <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#e2e8f0] dark:border-slate-800">
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-2.5">District</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-2.5">Hazard</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-2.5">Exposure</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-2.5 text-right">Risk</th>
              </tr>
            </thead>
            <tbody>
              {GEO_TABLE.map((row) => (
                <tr key={row.district} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 text-[12px] text-[#0f172a] dark:text-slate-300 font-medium">{row.district}</td>
                  <td className="py-2.5 text-[12px] text-[#64748b]">{row.hazard}</td>
                  <td className="py-2.5 text-[12px] text-[#64748b]">{row.exposure}</td>
                  <td className="py-2.5 text-right"><RiskBadge level={row.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scenario + Readiness gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Scenario Impact Snapshot</h3>
            <button className="text-[11px] font-medium text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
              <Zap className="h-3 w-3" /> Run Scenario
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SCENARIOS.map((s) => (
              <div key={s.name} className="rounded-xl border border-[#e2e8f0] dark:border-slate-800 p-3.5 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-medium text-[#0f172a] dark:text-slate-300">{s.name}</span>
                  <RiskBadge level={s.level} />
                </div>
                <p className="text-lg font-bold text-[#0f172a] dark:text-white">{s.value}</p>
                <p className="text-[10px] text-[#94a3b8] mt-0.5">Estimated exposed value</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col">
          <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white mb-2">BOG Reporting Readiness</h3>
          <div className="flex items-center justify-center py-2">
            <ReadinessGauge value={72} />
          </div>
          <div className="space-y-2 mt-2">
            {READINESS.slice(0, 3).map((r) => (
              <div key={r.area} className="flex items-center justify-between">
                <span className="text-[11px] text-[#64748b]">{r.area}</span>
                <span className={`text-[11px] font-semibold ${r.pct >= 80 ? "text-emerald-600" : r.pct >= 60 ? "text-blue-600" : "text-amber-600"}`}>{r.pct}%</span>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[11px] text-amber-600 font-medium flex items-center gap-1">
              <Clock className="h-3 w-3" /> Q2 update due in 12 days
            </p>
          </div>
        </div>
      </div>

      {/* Data Quality + Priority Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Data Quality & Gaps</h3>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {DATA_GAPS.length} issues
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8">
                <svg className="h-8 w-8 -rotate-90">
                  <circle cx="16" cy="16" r="12" fill="none" stroke="#f1f5f9" strokeWidth="3" className="dark:stroke-slate-800" />
                  <circle cx="16" cy="16" r="12" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray={`${86 * 0.754} 75.4`} strokeLinecap="round" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-blue-600">86</span>
              </div>
            </div>
          </div>

          {/* Progress bar overview */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-[#64748b]">Records assessed: <span className="font-medium text-[#0f172a] dark:text-white">48,230</span></span>
              <span className="text-[11px] text-[#64748b]">Clean: <span className="font-medium text-emerald-600">43,610</span></span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
              <div className="h-full bg-emerald-500 rounded-l-full" style={{ width: "90.4%" }} />
              <div className="h-full bg-amber-400" style={{ width: "5.8%" }} />
              <div className="h-full bg-red-400 rounded-r-full" style={{ width: "3.8%" }} />
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="flex items-center gap-1 text-[10px] text-[#94a3b8]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Clean
              </span>
              <span className="flex items-center gap-1 text-[10px] text-[#94a3b8]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Warnings
              </span>
              <span className="flex items-center gap-1 text-[10px] text-[#94a3b8]">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> Gaps
              </span>
            </div>
          </div>

          {/* Gap list */}
          <div className="space-y-1.5">
            {DATA_GAPS.map((g) => {
              const barWidth = parseInt(g.count.replace(",", "")) / 22;
              return (
                <div key={g.gap} className="group rounded-lg border border-transparent hover:border-[#e2e8f0] dark:hover:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-800/20 p-2 -mx-2 transition-all">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-[#0f172a] dark:text-slate-300">{g.gap}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-[#0f172a] dark:text-white tabular-nums">{g.count}</span>
                      <RiskBadge level={g.severity} />
                    </div>
                  </div>
                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        g.severity === "High" ? "bg-rose-400" : "bg-amber-400"
                      }`}
                      style={{ width: `${Math.min(barWidth, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <button className="mt-4 w-full flex items-center justify-center gap-1.5 h-8 rounded-lg border border-[#e2e8f0] dark:border-slate-700 text-[11px] font-medium text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors">
            Open Data Quality Centre <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Priority Actions</h3>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {ACTIONS.length}
              </span>
            </div>
            <button className="text-[11px] font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="space-y-2">
            {ACTIONS.map((a, i) => {
              const accent =
                a.priority === "Critical" ? "bg-red-500" :
                a.priority === "High" ? "bg-amber-500" : "bg-blue-500";
              return (
                <div
                  key={i}
                  className="group relative flex items-center gap-3 rounded-xl border border-[#e2e8f0] dark:border-slate-800 p-3 pl-4 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm transition-all overflow-hidden"
                >
                  {/* Left accent bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${accent}`} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide ${
                        a.priority === "Critical" ? "text-red-600" :
                        a.priority === "High" ? "text-amber-600" : "text-blue-600"
                      }`}>
                        {a.priority}
                      </span>
                      <span className="text-[10px] text-[#cbd5e1]">•</span>
                      <span className={`text-[10px] font-medium ${a.priority === "Critical" ? "text-red-600" : "text-[#94a3b8]"}`}>
                        Due in {a.due}
                      </span>
                    </div>
                    <p className="text-[12px] font-medium text-[#0f172a] dark:text-slate-200 leading-snug truncate">{a.task}</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <div className="h-4 w-4 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center">
                        <span className="text-[7px] font-bold text-slate-600 dark:text-slate-300">
                          {a.owner.split(" ").map(w => w[0]).join("")}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#64748b]">{a.owner}</span>
                    </div>
                  </div>

                  <button className="flex h-7 w-7 items-center justify-center rounded-lg text-[#94a3b8] hover:bg-slate-100 hover:text-[#0f172a] dark:hover:bg-slate-800 dark:hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="rounded-2xl border border-blue-200/60 dark:border-blue-900/40 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 dark:from-blue-950/20 dark:to-indigo-950/10 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex-shrink-0 shadow-sm shadow-blue-600/30">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={2} />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-blue-900 dark:text-blue-300 mb-1">ClimateRisk AI Insight</p>
            <p className="text-[12px] text-blue-800/70 dark:text-blue-400/80 leading-relaxed">
              Flood exposure increased by <span className="font-semibold">6.8%</span> this quarter, mainly due to new SME facilities in Accra Metro and Tema. Agriculture loans in drought-prone districts show a higher watchlist rate than the portfolio average. Transition-risk exposure is concentrated in mining, transport, and manufacturing sectors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
