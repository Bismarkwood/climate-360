"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";

const METRICS = [
  { label: "Data quality score", value: "88%", highlight: true },
  { label: "Records ready for import", value: "11,980" },
  { label: "Records with warnings", value: "470" },
  { label: "Records excluded", value: "0" },
  { label: "Missing coordinates", value: "410" },
  { label: "Missing insurance status", value: "780" },
];

interface Props {
  onImport: () => void;
  onBack: () => void;
}

export default function UploadDataQualityReview({ onImport, onBack }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Review data quality
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Your file is ready for import. Records with warnings will be imported and flagged for improvement.
        </p>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {METRICS.map((metric) => (
          <div
            key={metric.label}
            className={`rounded-lg border p-3 ${
              metric.highlight
                ? "border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/20"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
            <p className={`text-lg font-bold mt-0.5 ${
              metric.highlight
                ? "text-blue-700 dark:text-blue-400"
                : "text-slate-900 dark:text-white"
            }`}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Info note */}
      <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 p-3 mb-6">
        <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
          Records with missing coordinates will be geocoded automatically where possible. Records with missing insurance status will be flagged for manual update after import.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="h-11 px-4 rounded-lg border-slate-200 dark:border-slate-800"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          Back
        </Button>
        <Button
          onClick={onImport}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Import portfolio data
        </Button>
      </div>

      {/* Secondary */}
      <div className="mt-4">
        <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
          <Download className="h-3 w-3" />
          Download data quality report
        </button>
      </div>
    </div>
  );
}
