"use client";

import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Wallet,
  Building2,
  Database,
  Droplets,
  Sun,
  Wind,
  Waves,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Download,
  Filter,
  Eye,
  Plus,
  ChevronDown,
  FileText,
  Zap,
  Shield,
  BarChart3,
} from "lucide-react";

// === KPI Cards ===
const KPI_CARDS = [
  { label: "Total Portfolio Assessed", value: "GHS 2.48B", sub: "94% of active facilities", icon: Wallet, color: "blue" },
  { label: "High Climate-Risk Exposure", value: "GHS 384.6M", sub: "15.5% of portfolio", icon: AlertTriangle, color: "red" },
  { label: "Physical Risk Exposure", value: "GHS 268.2M", sub: "Flood, drought, heat, coastal", icon: Droplets, color: "sky" },
  { label: "Transition Risk Exposure", value: "GHS 146.8M", sub: "Carbon-sensitive sectors", icon: TrendingUp, color: "emerald" },
  { label: "Collateral at Risk", value: "GHS 211.4M", sub: "Properties, farms, plants", icon: Building2, color: "amber" },
  { label: "Climate Watchlist", value: "612", sub: "Facilities needing review", icon: Eye, color: "violet" },
  { label: "Data Quality Score", value: "86%", sub: "1,240 records flagged", icon: Database, color: "teal" },
  { label: "Concentration Alerts", value: "5 districts", sub: "High exposure zones", icon: MapPin, color: "rose" },
];

const CARD_COLORS: Record<string, { bg: string; icon: string }> = {
  blue: { bg: "bg-blue-50 dark:bg-blue-950/30", icon: "text-blue-600" },
  red: { bg: "bg-red-50 dark:bg-red-950/30", icon: "text-red-600" },
  sky: { bg: "bg-sky-50 dark:bg-sky-950/30", icon: "text-sky-600" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/30", icon: "text-emerald-600" },
  amber: { bg: "bg-amber-50 dark:bg-amber-950/30", icon: "text-amber-600" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950/30", icon: "text-violet-600" },
  teal: { bg: "bg-teal-50 dark:bg-teal-950/30", icon: "text-teal-600" },
  rose: { bg: "bg-rose-50 dark:bg-rose-950/30", icon: "text-rose-600" },
};

// === Physical Hazards ===
const PHYSICAL_HAZARDS = [
  { name: "Flood", exposure: "GHS 142.5M", pct: 53, icon: Droplets, risk: "High" },
  { name: "Drought", exposure: "GHS 86.3M", pct: 32, icon: Sun, risk: "High" },
  { name: "Heat Stress", exposure: "GHS 28.7M", pct: 11, icon: Wind, risk: "Moderate" },
  { name: "Coastal Risk", exposure: "GHS 10.7M", pct: 4, icon: Waves, risk: "Moderate" },
];

// === Transition Sectors ===
const TRANSITION_SECTORS = [
  { name: "Mining", exposure: "GHS 62.4M", driver: "Regulatory/environmental", pct: 42 },
  { name: "Transport", exposure: "GHS 31.8M", driver: "Fuel transition", pct: 22 },
  { name: "Manufacturing", exposure: "GHS 28.2M", driver: "Energy intensity", pct: 19 },
  { name: "Oil & Gas Services", exposure: "GHS 24.4M", driver: "Carbon transition", pct: 17 },
];

// === Sector Table ===
const SECTOR_TABLE = [
  { sector: "Agriculture", total: "GHS 420M", highRisk: "GHS 112M", share: "16.9%", risk: "Drought", trend: "up" },
  { sector: "Real Estate", total: "GHS 510M", highRisk: "GHS 98M", share: "20.5%", risk: "Flood/Coastal", trend: "up" },
  { sector: "SME/Retail", total: "GHS 380M", highRisk: "GHS 76M", share: "15.3%", risk: "Flood", trend: "flat" },
  { sector: "Mining", total: "GHS 210M", highRisk: "GHS 58M", share: "8.4%", risk: "Transition", trend: "down" },
  { sector: "Transport", total: "GHS 160M", highRisk: "GHS 41M", share: "6.4%", risk: "Fuel transition", trend: "up" },
];

// === Geographic Table ===
const GEO_TABLE = [
  { district: "Accra Metro", hazard: "Flood", exposure: "GHS 42.7M", facilities: "328", collateral: "GHS 31.2M", risk: "High" },
  { district: "Tema", hazard: "Coastal/Flood", exposure: "GHS 38.5M", facilities: "212", collateral: "GHS 28.4M", risk: "High" },
  { district: "Tamale", hazard: "Drought", exposure: "GHS 31.2M", facilities: "185", collateral: "GHS 12.9M", risk: "High" },
  { district: "Kumasi Metro", hazard: "Flood/Heat", exposure: "GHS 29.6M", facilities: "245", collateral: "GHS 18.1M", risk: "Moderate" },
  { district: "Sekondi-Takoradi", hazard: "Coastal", exposure: "GHS 22.4M", facilities: "96", collateral: "GHS 15.3M", risk: "Moderate" },
];

// === Concentration ===
const CONCENTRATION = [
  { concentration: "Agriculture loans in drought-prone districts", exposure: "GHS 86.3M", concern: "Repayment stress", action: "Run drought scenario" },
  { concentration: "Real estate collateral in flood zones", exposure: "GHS 124.8M", concern: "Collateral impairment", action: "Review valuation" },
  { concentration: "SME loans in flood-prone markets", exposure: "GHS 54.1M", concern: "Business disruption", action: "Add to watchlist" },
  { concentration: "Mining sector exposure", exposure: "GHS 58.0M", concern: "Transition/regulatory", action: "Request transition plans" },
];

// === Watchlist ===
const WATCHLIST = [
  { borrower: "ABC Farms Ltd", facility: "LN-2026-001", sector: "Agriculture", exposure: "GHS 500K", riskType: "Drought", status: "Watchlist" },
  { borrower: "Tema Estates Ltd", facility: "LN-2026-017", sector: "Real Estate", exposure: "GHS 2.4M", riskType: "Flood", status: "Performing" },
  { borrower: "NorthHaul Logistics", facility: "LN-2026-088", sector: "Transport", exposure: "GHS 1.1M", riskType: "Transition", status: "Performing" },
  { borrower: "Goldline Services", facility: "LN-2026-104", sector: "Mining", exposure: "GHS 3.6M", riskType: "Transition", status: "Watchlist" },
];

function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, { dot: string; text: string; bg: string; ring: string }> = {
    Critical: { dot: "bg-red-500", text: "text-red-700 dark:text-red-300", bg: "bg-red-50 dark:bg-red-950/30", ring: "ring-red-200/60 dark:ring-red-800/40" },
    High: { dot: "bg-rose-500", text: "text-rose-700 dark:text-rose-300", bg: "bg-rose-50 dark:bg-rose-950/30", ring: "ring-rose-200/60 dark:ring-rose-800/40" },
    Moderate: { dot: "bg-amber-500", text: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50 dark:bg-amber-950/30", ring: "ring-amber-200/60 dark:ring-amber-800/40" },
    Low: { dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-300", bg: "bg-emerald-50 dark:bg-emerald-950/30", ring: "ring-emerald-200/60 dark:ring-emerald-800/40" },
  };
  const s = styles[level] || styles.Moderate;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium pl-1.5 pr-2 py-[3px] rounded-md ring-1 ${s.bg} ${s.text} ${s.ring}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {level}
    </span>
  );
}

function FilterPill({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-1 h-7 px-2.5 rounded-lg border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-medium text-[#475569] dark:text-slate-300 hover:border-blue-300 hover:text-blue-600 transition-colors">
      {label}
      <ChevronDown className="h-3 w-3 text-[#94a3b8]" strokeWidth={2} />
    </button>
  );
}

export default function PortfolioRiskPage() {
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#0f172a] dark:text-white">Portfolio Risk Overview</h1>
          <p className="text-[13px] text-[#64748b] dark:text-slate-400 mt-0.5">
            Monitor climate-related financial risk exposure across loans, borrowers, collateral, sectors, and locations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[12px] font-medium text-[#475569] dark:text-slate-300 hover:border-slate-300 transition-colors">
            <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
            Export Report
          </button>
          <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[12px] font-medium text-[#475569] dark:text-slate-300 hover:border-slate-300 transition-colors">
            <Zap className="h-3.5 w-3.5" strokeWidth={1.8} />
            Run Scenario
          </button>
          <button className="flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-medium shadow-sm shadow-blue-600/20 transition-colors">
            <FileText className="h-3.5 w-3.5" strokeWidth={1.8} />
            Board Summary
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8] mr-1">
          <Filter className="h-3.5 w-3.5" strokeWidth={1.8} />
          Filters
        </div>
        <FilterPill label="Q2 2026" />
        <FilterPill label="All Portfolios" />
        <FilterPill label="All Regions" />
        <FilterPill label="All Sectors" />
        <FilterPill label="All Risk Types" />
        <FilterPill label="All Levels" />
      </div>

      {/* Risk Status Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] p-5 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/4 opacity-5">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <circle cx="80" cy="50" r="60" fill="white" />
          </svg>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-400/30">
              <Shield className="h-4 w-4 text-amber-300" strokeWidth={1.8} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[12px] text-blue-200">Risk Status:</span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium pl-1.5 pr-2 py-[3px] rounded-md bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Elevated
                </span>
              </div>
              <p className="text-[12px] text-blue-100/80 max-w-xl">
                GHS 384.6M of the assessed portfolio is exposed to high climate-related risk. Highest exposure in agriculture, real estate, SME, mining, and transport.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-[20px] font-bold">GHS 268.2M</p>
              <p className="text-[10px] text-blue-200">Physical Risk</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-right">
              <p className="text-[20px] font-bold">GHS 146.8M</p>
              <p className="text-[10px] text-blue-200">Transition Risk</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-4 gap-3">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          const c = CARD_COLORS[card.color];
          return (
            <div key={card.label} className="group rounded-xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-sm transition-all cursor-pointer">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg mb-3 ${c.bg}`}>
                <Icon className={`h-4 w-4 ${c.icon}`} strokeWidth={1.8} />
              </div>
              <p className="text-[18px] font-bold text-[#0f172a] dark:text-white leading-tight">{card.value}</p>
              <p className="text-[11px] font-medium text-[#475569] dark:text-slate-400 mt-0.5">{card.label}</p>
              <p className="text-[10px] text-[#94a3b8] mt-0.5">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Physical vs Transition Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Physical */}
        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-blue-500" strokeWidth={1.8} />
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Physical Risk Exposure</h3>
            </div>
            <RiskBadge level="High" />
          </div>
          <div className="space-y-4">
            {PHYSICAL_HAZARDS.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.name} className="group/row rounded-lg p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/30">
                        <Icon className="h-3.5 w-3.5 text-blue-600" strokeWidth={1.8} />
                      </div>
                      <span className="text-[13px] font-medium text-[#0f172a] dark:text-slate-300">{h.name}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[12px] font-semibold text-[#0f172a] dark:text-white">{h.exposure}</span>
                      <RiskBadge level={h.risk} />
                    </div>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ml-[38px]">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${h.pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transition */}
        <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" strokeWidth={1.8} />
              <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Transition Risk Exposure</h3>
            </div>
            <RiskBadge level="Moderate" />
          </div>
          <div className="space-y-4">
            {TRANSITION_SECTORS.map((s) => (
              <div key={s.name} className="group/row rounded-lg p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] font-medium text-[#0f172a] dark:text-slate-300">{s.name}</span>
                  <span className="text-[12px] font-semibold text-[#0f172a] dark:text-white">{s.exposure}</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.pct}%` }} />
                </div>
                <p className="text-[10px] text-[#94a3b8] mt-1">{s.driver}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sector Exposure */}
      <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#94a3b8]" strokeWidth={1.8} />
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Top Climate-Exposed Sectors</h3>
          </div>
          <button className="text-[11px] font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View all sectors <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] dark:border-slate-800">
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Sector</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Total Exposure</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">High-Risk</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Portfolio Share</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Main Risk</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3 text-right">Trend</th>
              </tr>
            </thead>
            <tbody>
              {SECTOR_TABLE.map((row) => (
                <tr key={row.sector} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-slate-800/20 transition-colors cursor-pointer">
                  <td className="py-3 text-[12px] text-[#0f172a] dark:text-slate-300 font-medium">{row.sector}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.total}</td>
                  <td className="py-3 text-[12px] font-semibold text-[#0f172a] dark:text-white">{row.highRisk}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.share}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.risk}</td>
                  <td className="py-3 text-right">
                    {row.trend === "up" && <TrendingUp className="h-3.5 w-3.5 text-red-500 inline" />}
                    {row.trend === "down" && <TrendingDown className="h-3.5 w-3.5 text-emerald-500 inline" />}
                    {row.trend === "flat" && <span className="text-[#94a3b8]">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Geographic Exposure */}
      <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#94a3b8]" strokeWidth={1.8} />
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">High-Risk Locations</h3>
          </div>
          <button className="text-[11px] font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View map <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] dark:border-slate-800">
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">District</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Main Hazard</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Exposure</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Facilities</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Collateral at Risk</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3 text-right">Risk</th>
              </tr>
            </thead>
            <tbody>
              {GEO_TABLE.map((row) => (
                <tr key={row.district} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-slate-800/20 transition-colors cursor-pointer">
                  <td className="py-3 text-[12px] text-[#0f172a] dark:text-slate-300 font-medium">{row.district}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.hazard}</td>
                  <td className="py-3 text-[12px] font-semibold text-[#0f172a] dark:text-white">{row.exposure}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.facilities}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.collateral}</td>
                  <td className="py-3 text-right"><RiskBadge level={row.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Concentration Risk */}
      <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Climate Concentration Risk</h3>
        </div>
        <div className="space-y-2.5">
          {CONCENTRATION.map((c, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl border border-[#e2e8f0] dark:border-slate-800 p-3.5 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
              <div className="flex-1 min-w-0 mr-4">
                <p className="text-[12px] font-medium text-[#0f172a] dark:text-slate-200 truncate">{c.concentration}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] font-semibold text-[#0f172a] dark:text-white">{c.exposure}</span>
                  <span className="text-[10px] text-[#94a3b8]">{c.concern}</span>
                </div>
              </div>
              <button className="flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700 flex-shrink-0">
                {c.action} <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Watchlist */}
      <div className="rounded-2xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-[#94a3b8]" strokeWidth={1.8} />
            <h3 className="text-[14px] font-semibold text-[#0f172a] dark:text-white">Climate Risk Watchlist</h3>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-violet-50 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
              {WATCHLIST.length} items
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 h-7 px-2.5 rounded-lg border border-[#e2e8f0] dark:border-slate-700 text-[11px] font-medium text-[#475569] dark:text-slate-300 hover:border-slate-300 transition-colors">
              <Plus className="h-3 w-3" strokeWidth={2} /> Add
            </button>
            <button className="flex items-center gap-1 h-7 px-2.5 rounded-lg border border-[#e2e8f0] dark:border-slate-700 text-[11px] font-medium text-[#475569] dark:text-slate-300 hover:border-slate-300 transition-colors">
              <Download className="h-3 w-3" strokeWidth={1.8} /> Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead>
              <tr className="border-b border-[#e2e8f0] dark:border-slate-800">
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Borrower</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Facility</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Sector</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Exposure</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3">Risk Type</th>
                <th className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {WATCHLIST.map((row) => (
                <tr key={row.facility} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-slate-800/20 transition-colors cursor-pointer">
                  <td className="py-3 text-[12px] text-[#0f172a] dark:text-slate-300 font-medium">{row.borrower}</td>
                  <td className="py-3 text-[11px] text-[#64748b] font-mono">{row.facility}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.sector}</td>
                  <td className="py-3 text-[12px] font-semibold text-[#0f172a] dark:text-white">{row.exposure}</td>
                  <td className="py-3 text-[12px] text-[#64748b]">{row.riskType}</td>
                  <td className="py-3 text-right">
                    <span className={`text-[10px] font-medium px-2 py-[3px] rounded-md ${
                      row.status === "Watchlist" ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200/60 dark:bg-amber-950/30 dark:text-amber-300" :
                      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60 dark:bg-emerald-950/30 dark:text-emerald-300"
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
