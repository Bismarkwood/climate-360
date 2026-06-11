"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const EXPOSURE_TREND = [
  { month: "Jan", physical: 210, transition: 110 },
  { month: "Feb", physical: 224, transition: 118 },
  { month: "Mar", physical: 238, transition: 122 },
  { month: "Apr", physical: 245, transition: 130 },
  { month: "May", physical: 252, transition: 136 },
  { month: "Jun", physical: 261, transition: 140 },
  { month: "Jul", physical: 268, transition: 147 },
];

const RISK_SPLIT = [
  { name: "Flood", value: 142.5, color: "#2563eb" },
  { name: "Drought", value: 86.3, color: "#3b82f6" },
  { name: "Heat Stress", value: 28.7, color: "#60a5fa" },
  { name: "Coastal", value: 10.7, color: "#93c5fd" },
];

const SECTOR_BARS = [
  { sector: "Real Estate", value: 98 },
  { sector: "Agriculture", value: 112 },
  { sector: "SME/Retail", value: 76 },
  { sector: "Mining", value: 58 },
  { sector: "Transport", value: 41 },
];

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[#e2e8f0] dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 shadow-lg">
      {label && <p className="text-[11px] font-medium text-[#0f172a] dark:text-white mb-1">{label}</p>}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span className="text-[11px] text-[#64748b] capitalize">{p.name}:</span>
          <span className="text-[11px] font-semibold text-[#0f172a] dark:text-white">GHS {p.value}M</span>
        </div>
      ))}
    </div>
  );
}

export function ExposureTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={EXPOSURE_TREND} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="physicalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="transitionGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
        <Tooltip content={<ChartTooltip />} />
        <Area type="monotone" dataKey="physical" stroke="#2563eb" strokeWidth={2.5} fill="url(#physicalGrad)" />
        <Area type="monotone" dataKey="transition" stroke="#10b981" strokeWidth={2.5} fill="url(#transitionGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function PhysicalRiskDonut() {
  const total = RISK_SPLIT.reduce((s, r) => s + r.value, 0);
  return (
    <div className="space-y-4">
      {/* Donut */}
      <div className="flex justify-center">
        <div className="relative">
          <ResponsiveContainer width={150} height={150}>
            <PieChart>
              <Pie
                data={RISK_SPLIT}
                dataKey="value"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={3}
                startAngle={90}
                endAngle={-270}
              >
                {RISK_SPLIT.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[18px] font-bold text-[#0f172a] dark:text-white leading-tight">GHS {total.toFixed(0)}M</span>
            <span className="text-[10px] text-[#94a3b8]">Total Exposure</span>
          </div>
        </div>
      </div>
      {/* Legend items with progress bars */}
      <div className="space-y-2.5">
        {RISK_SPLIT.map((r) => {
          const pct = Math.round((r.value / total) * 100);
          return (
            <div key={r.name}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ background: r.color }} />
                  <span className="text-[12px] text-[#475569] dark:text-slate-400">{r.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#0f172a] dark:text-white">GHS {r.value}M</span>
                  <span className="text-[10px] text-[#94a3b8]">{pct}%</span>
                </div>
              </div>
              <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: r.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SectorBarChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={SECTOR_BARS} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }} barSize={14}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="sector"
          tick={{ fontSize: 11, fill: "#64748b" }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "#f8fafc" }} />
        <Bar dataKey="value" fill="#2563eb" radius={[0, 4, 4, 0]} name="high-risk" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ReadinessGauge({ value }: { value: number }) {
  const data = [{ name: "readiness", value, fill: "#2563eb" }];
  return (
    <div className="relative">
      <ResponsiveContainer width={160} height={160}>
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar background={{ fill: "#f1f5f9" }} dataKey="value" cornerRadius={20} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[#0f172a] dark:text-white">{value}%</span>
        <span className="text-[10px] text-[#94a3b8]">Ready</span>
      </div>
    </div>
  );
}

const SPARK_DATA: Record<string, { v: number }[]> = {
  up: [{ v: 30 }, { v: 35 }, { v: 32 }, { v: 40 }, { v: 38 }, { v: 48 }, { v: 52 }],
  down: [{ v: 50 }, { v: 46 }, { v: 48 }, { v: 40 }, { v: 42 }, { v: 36 }, { v: 32 }],
};

export function Sparkline({ trend, color }: { trend: "up" | "down"; color: string }) {
  const id = `spark-${color.replace("#", "")}-${trend}`;
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={SPARK_DATA[trend]} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
