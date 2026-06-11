"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PieChart,
  FileSearch,
  Building2,
  Map,
  FlaskConical,
  FileText,
  TrendingUp,
  Shield,
  Database,
  Bell,
  Search,
  Globe,
  Menu,
  HelpCircle,
  X,
  LogOut,
  Plus,
  ChevronDown,
  ChevronRight,
  Calendar,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  subItems?: { href: string; label: string }[];
};

const NAV_SECTIONS: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Risk Intelligence",
    items: [
      {
        href: "/portfolio-risk",
        label: "Portfolio Risk",
        icon: PieChart,
        subItems: [
          { href: "/portfolio-risk", label: "Overview" },
          { href: "/portfolio-risk/physical", label: "Physical Risk" },
          { href: "/portfolio-risk/transition", label: "Transition Risk" },
          { href: "/portfolio-risk/sector", label: "Sector Exposure" },
          { href: "/portfolio-risk/geographic", label: "Geographic Exposure" },
          { href: "/portfolio-risk/concentration", label: "Concentration Risk" },
          { href: "/portfolio-risk/watchlist", label: "Watchlist" },
        ],
      },
      { href: "/loan-screening", label: "Loan Screening", icon: FileSearch },
      { href: "/collateral-risk", label: "Collateral Risk", icon: Building2 },
      { href: "/climate-map", label: "Climate Map", icon: Map },
      { href: "/scenario-analysis", label: "Scenario Analysis", icon: FlaskConical },
    ],
  },
  {
    label: "Compliance",
    items: [
      { href: "/reports", label: "Reports & Disclosures", icon: FileText },
      { href: "/transition-plan", label: "Transition Plan", icon: TrendingUp },
      { href: "/governance", label: "Governance & Controls", icon: Shield },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/data-sources", label: "Data Sources", icon: Database },
      { href: "/alerts", label: "Alerts & Tasks", icon: Bell },
    ],
  },
];

// Page meta for top bar context
const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Institution-wide climate-risk overview" },
  "/portfolio-risk": { title: "Portfolio Risk Overview", subtitle: "Monitor climate-related financial risk across loans, borrowers, collateral, sectors, and locations" },
  "/portfolio-risk/physical": { title: "Physical Risk", subtitle: "Flood, drought, heat stress, and coastal risk exposure across your portfolio" },
  "/portfolio-risk/transition": { title: "Transition Risk", subtitle: "Carbon-intensive and policy-sensitive sector exposure analysis" },
  "/portfolio-risk/sector": { title: "Sector Exposure", subtitle: "Climate risk concentration by industry sector" },
  "/portfolio-risk/geographic": { title: "Geographic Exposure", subtitle: "Climate risk exposure by region, district, and location" },
  "/portfolio-risk/concentration": { title: "Concentration Risk", subtitle: "Identify climate risk concentrations requiring action" },
  "/portfolio-risk/watchlist": { title: "Climate Risk Watchlist", subtitle: "Facilities and borrowers under climate-risk monitoring" },
  "/loan-screening": { title: "Loan Screening", subtitle: "Screen loan applications and existing facilities for climate-related risk" },
  "/collateral-risk": { title: "Collateral Risk", subtitle: "Assess pledged assets for climate hazard exposure" },
  "/climate-map": { title: "Climate Map", subtitle: "View loans, collateral, branches, and climate-risk layers on a map" },
  "/scenario-analysis": { title: "Scenario Analysis", subtitle: "Test how climate scenarios could affect your loan book and operations" },
  "/reports": { title: "Reports & Disclosures", subtitle: "Generate internal, Board, and Bank of Ghana-ready reports" },
  "/transition-plan": { title: "Transition Plan", subtitle: "Create, track, and report your climate-related transition strategy" },
  "/governance": { title: "Governance & Controls", subtitle: "Document governance structures, roles, policies, and controls" },
  "/data-sources": { title: "Data Sources", subtitle: "Manage uploads, integrations, climate layers, and data quality" },
  "/alerts": { title: "Alerts & Tasks", subtitle: "View risk notifications and compliance deadlines" },
  "/users": { title: "Users & Access", subtitle: "Manage users, roles, permissions, and audit logs" },
  "/settings": { title: "Settings", subtitle: "Configure institution profile, risk appetite, and security" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedNav, setExpandedNav] = useState<string | null>(
    pathname.startsWith("/portfolio-risk") ? "/portfolio-risk" : null
  );
  const pageMeta = PAGE_META[pathname] || { title: "ClimateRisk AI", subtitle: "" };

  return (
    <div className="flex h-screen bg-[#f8f9fb] dark:bg-slate-950 overflow-hidden">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col w-[256px] bg-white dark:bg-slate-900 border-r border-[#e2e8f0] dark:border-slate-800 transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 shadow-sm shadow-blue-600/20">
              <Globe className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-[#0f172a] dark:text-white leading-tight tracking-tight">
                ClimateRisk AI
              </p>
              <p className="text-[10px] text-[#64748b] dark:text-slate-500 leading-tight">
                Financial Climate Intelligence
              </p>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-400 hover:text-slate-600"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Navigation sections */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {NAV_SECTIONS.map((section, sIdx) => (
            <div key={section.label} className={sIdx > 0 ? "mt-5" : ""}>
              <p className="text-[10px] font-semibold text-[#94a3b8] dark:text-slate-500 uppercase tracking-[0.08em] px-3 mb-1.5">
                {section.label}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.subItems && pathname.startsWith(item.href));
                  const isExpanded = expandedNav === item.href;
                  const hasSubItems = item.subItems && item.subItems.length > 0;

                  return (
                    <div key={item.href}>
                      <div className="relative">
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMobileOpen(false);
                            if (hasSubItems) {
                              setExpandedNav(isExpanded ? null : item.href);
                            }
                          }}
                          className={`relative flex items-center gap-2.5 px-3 py-[10px] rounded-xl text-[13px] transition-all ${
                            isActive
                              ? "bg-[#eef4ff] dark:bg-blue-950/40 text-[#2563eb] dark:text-blue-400 font-medium"
                              : "text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a] dark:hover:bg-slate-800 dark:hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#2563eb] rounded-r-full" />
                          )}
                          <Icon className={`h-[18px] w-[18px] ${isActive ? "text-[#2563eb] dark:text-blue-400" : "text-[#94a3b8]"}`} strokeWidth={1.6} />
                          <span className="flex-1">{item.label}</span>
                          {hasSubItems && (
                            <ChevronRight className={`h-3.5 w-3.5 text-[#94a3b8] transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} strokeWidth={2} />
                          )}
                        </Link>
                      </div>
                      {/* Sub-items */}
                      {hasSubItems && isExpanded && (
                        <div className="ml-[30px] mt-0.5 mb-1 space-y-0.5 border-l border-[#e2e8f0] dark:border-slate-800 pl-3">
                          {item.subItems!.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-2.5 py-[7px] rounded-lg text-[12px] transition-colors ${
                                  isSubActive
                                    ? "text-[#2563eb] dark:text-blue-400 font-medium bg-blue-50/50 dark:bg-blue-950/20"
                                    : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] dark:hover:text-white dark:hover:bg-slate-800"
                                }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Profile card */}
        <div className="border-t border-[#e2e8f0] dark:border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center ring-2 ring-blue-100 dark:ring-blue-900/30">
              <span className="text-xs font-bold text-white">JA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[#0f172a] dark:text-white truncate">
                Joseph A.
              </p>
              <p className="text-[11px] text-[#94a3b8] dark:text-slate-500 truncate">
                Risk Manager
              </p>
            </div>
            <button className="text-[#94a3b8] hover:text-red-500 transition-colors">
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="border-b border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 px-4 lg:px-6">
          {/* Row 1: Page title + right actions */}
          <div className="flex items-center justify-between h-[52px]">
            {/* Left: mobile menu + page title */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden text-slate-500 hover:text-slate-700 dark:hover:text-white"
              >
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              </button>
              <div>
                <h1 className="text-[15px] font-bold text-[#0f172a] dark:text-white leading-tight">
                  {pageMeta.title}
                </h1>
                <p className="text-[11px] text-[#94a3b8] dark:text-slate-500 leading-tight hidden sm:block">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            {/* Right: notifications + help + profile */}
            <div className="flex items-center gap-1">
              <button className="relative flex items-center justify-center h-8 w-8 rounded-lg text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a] dark:hover:bg-slate-800 dark:hover:text-white transition-colors">
                <Bell className="h-[17px] w-[17px]" strokeWidth={1.6} />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-[1.5px] ring-white dark:ring-slate-900" />
              </button>
              <button className="relative flex items-center justify-center h-8 w-8 rounded-lg text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a] dark:hover:bg-slate-800 dark:hover:text-white transition-colors">
                <HelpCircle className="h-[17px] w-[17px]" strokeWidth={1.6} />
              </button>
              <div className="w-px h-5 bg-[#e2e8f0] dark:bg-slate-700 mx-1.5" />
              <button className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-[#f1f5f9] dark:hover:bg-slate-800 transition-colors">
                <div className="h-7 w-7 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-white">JA</span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-[12px] font-medium text-[#0f172a] dark:text-white leading-tight">
                    Joseph A.
                  </p>
                  <p className="text-[10px] text-[#94a3b8] leading-tight">
                    Risk Manager
                  </p>
                </div>
                <ChevronDown className="h-3 w-3 text-[#94a3b8] hidden md:block" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Row 2: Search + period + quick action */}
          <div className="flex items-center gap-3 pb-3 -mt-0.5">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="flex items-center gap-2 bg-[#f8fafc] dark:bg-slate-800 rounded-lg px-3 py-2 border border-[#e2e8f0] dark:border-slate-700">
                <Search className="h-3.5 w-3.5 text-[#94a3b8]" strokeWidth={1.6} />
                <input
                  type="text"
                  placeholder="Search loans, borrowers, collateral, branches, reports..."
                  className="bg-transparent border-none outline-none text-[12px] text-[#0f172a] dark:text-slate-300 placeholder:text-[#94a3b8] w-full"
                />
                <kbd className="hidden sm:inline-flex h-[18px] items-center rounded border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 px-1 text-[9px] font-medium text-[#94a3b8]">
                  Ctrl K
                </kbd>
              </div>
            </div>

            {/* Period selector */}
            <button className="hidden sm:flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[12px] font-medium text-[#0f172a] dark:text-slate-300 hover:bg-[#f1f5f9] dark:hover:bg-slate-700 transition-colors">
              <Calendar className="h-3.5 w-3.5 text-[#94a3b8]" strokeWidth={1.6} />
              <span>Q2 2026</span>
              <ChevronDown className="h-3 w-3 text-[#94a3b8]" strokeWidth={2} />
            </button>

            {/* Quick action */}
            <button className="hidden sm:flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-medium transition-colors shadow-sm shadow-blue-600/20">
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              <span>New Screening</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-7">
          {children}
        </main>
      </div>
    </div>
  );
}
