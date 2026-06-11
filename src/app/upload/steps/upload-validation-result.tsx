"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2, Download, AlertTriangle } from "lucide-react";

const SUMMARY = [
  { label: "Records found", value: "12,450" },
  { label: "Valid records", value: "12,100" },
  { label: "Records with warnings", value: "350" },
  { label: "Critical errors", value: "0" },
  { label: "Data quality score", value: "92%", highlight: true },
];

const WARNINGS = [
  { issue: "Missing borrower location", records: "220", action: "Required" },
  { issue: "Missing sector", records: "90", action: "Required" },
  { issue: "Duplicate Loan ID", records: "35", action: "Review" },
  { issue: "Missing GhanaPost GPS", records: "450", action: "Warning" },
];

interface Props {
  onContinue: () => void;
  onReplace: () => void;
}

export default function UploadValidationResult({ onContinue, onReplace }: Props) {
  return (
    <div>
      {/* Success header */}
      <div className="flex items-start gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex-shrink-0">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Loan portfolio file validated successfully
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your file passed validation. Some records have warnings that can be improved but are not blocking.
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {SUMMARY.map((item) => (
          <div
            key={item.label}
            className={`rounded-lg border p-3 ${
              item.highlight
                ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className={`text-lg font-bold mt-0.5 ${
              item.highlight
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-slate-900 dark:text-white"
            }`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Warnings table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden mb-6">
        <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-950/20 border-b border-slate-200 dark:border-slate-800">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Some records need attention
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          <div className="grid grid-cols-3 px-4 py-2 bg-slate-50 dark:bg-slate-900">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Issue</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Records</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Action</span>
          </div>
          {WARNINGS.map((w) => (
            <div key={w.issue} className="grid grid-cols-3 px-4 py-2.5">
              <span className="text-xs text-slate-700 dark:text-slate-300">{w.issue}</span>
              <span className="text-xs text-slate-500">{w.records}</span>
              <span className={`text-xs font-medium ${
                w.action === "Required" ? "text-red-600" : w.action === "Warning" ? "text-amber-600" : "text-blue-600"
              }`}>
                {w.action}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="flex items-center gap-3">
        <Button
          onClick={onContinue}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Continue to field mapping
        </Button>
      </div>
      <div className="flex items-center gap-4 mt-4">
        <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
          <Download className="h-3 w-3" />
          Download validation report
        </button>
        <button
          onClick={onReplace}
          className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors"
        >
          Replace file
        </button>
      </div>
    </div>
  );
}
