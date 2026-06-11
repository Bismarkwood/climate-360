"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, Clock, FileText, BarChart3, Download } from "lucide-react";
import type { UploadCategory } from "../page";

const CATEGORY_LABELS: Record<UploadCategory, string> = {
  "loan-portfolio": "Loan portfolio",
  "collateral-register": "Collateral register",
  "branch-locations": "Branch & ATM locations",
  "insurance-data": "Insurance & mitigation data",
};

const PROCESSES = [
  { name: "Portfolio import", status: "complete" as const, icon: CheckCircle2 },
  { name: "Location matching", status: "in-progress" as const, icon: Loader2 },
  { name: "Climate exposure scoring", status: "queued" as const, icon: Clock },
  { name: "Data quality report", status: "ready" as const, icon: FileText },
];

interface Props {
  category: UploadCategory;
  onUploadAnother: () => void;
}

export default function UploadImportComplete({ category, onUploadAnother }: Props) {
  return (
    <div>
      {/* Success header */}
      <div className="flex items-start gap-3 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex-shrink-0">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {CATEGORY_LABELS[category]} imported successfully
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your portfolio data has been added to your institution workspace. ClimateRisk AI will now begin location matching, exposure analysis, and risk scoring.
          </p>
        </div>
      </div>

      {/* Process status */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Processing status</span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {PROCESSES.map((process) => {
            const Icon = process.icon;
            return (
              <div key={process.name} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-slate-700 dark:text-slate-300">{process.name}</span>
                <div className="flex items-center gap-2">
                  {process.status === "complete" && (
                    <>
                      <Icon className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs font-medium text-emerald-600">Complete</span>
                    </>
                  )}
                  {process.status === "in-progress" && (
                    <>
                      <Icon className="h-4 w-4 text-blue-600 animate-spin" />
                      <span className="text-xs font-medium text-blue-600">In progress</span>
                    </>
                  )}
                  {process.status === "queued" && (
                    <>
                      <Icon className="h-4 w-4 text-slate-400" />
                      <span className="text-xs font-medium text-slate-400">Queued</span>
                    </>
                  )}
                  {process.status === "ready" && (
                    <>
                      <Icon className="h-4 w-4 text-blue-600" />
                      <span className="text-xs font-medium text-blue-600">Ready</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next actions */}
      <div className="space-y-3">
        <Button
          onClick={onUploadAnother}
          className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Upload another category
        </Button>
        <div className="flex items-center gap-4 justify-center">
          <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
            <BarChart3 className="h-3 w-3" />
            View portfolio dashboard
          </button>
          <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
            <Download className="h-3 w-3" />
            Download import report
          </button>
        </div>
      </div>
    </div>
  );
}
