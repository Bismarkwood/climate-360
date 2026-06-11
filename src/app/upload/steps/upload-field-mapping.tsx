"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, AlertCircle } from "lucide-react";

const MAPPINGS = [
  { platformField: "Customer ID", fileColumn: "CUSTOMER_NO", status: "matched" as const },
  { platformField: "Loan ID", fileColumn: "FACILITY_ID", status: "matched" as const },
  { platformField: "Outstanding balance", fileColumn: "CURRENT_BALANCE", status: "matched" as const },
  { platformField: "Sector", fileColumn: "INDUSTRY_CLASS", status: "matched" as const },
  { platformField: "Borrower location", fileColumn: "BUSINESS_ADDRESS", status: "review" as const },
  { platformField: "Maturity date", fileColumn: "EXPIRY_DATE", status: "matched" as const },
  { platformField: "Loan amount", fileColumn: "ORIGINAL_AMOUNT", status: "matched" as const },
  { platformField: "Loan type", fileColumn: "FACILITY_TYPE", status: "matched" as const },
  { platformField: "Branch", fileColumn: "BRANCH_CODE", status: "matched" as const },
  { platformField: "Repayment status", fileColumn: "LOAN_STATUS", status: "matched" as const },
];

interface Props {
  onContinue: () => void;
  onBack: () => void;
}

export default function UploadFieldMapping({ onContinue, onBack }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Map your file fields
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Match your file columns to ClimateRisk AI fields. We have auto-matched the fields we could identify.
        </p>
      </div>

      {/* Mapping table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden mb-6">
        {/* Table header */}
        <div className="grid grid-cols-[1fr_1fr_80px] px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
            ClimateRisk AI field
          </span>
          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
            Your file column
          </span>
          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
            Status
          </span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {MAPPINGS.map((mapping) => (
            <div
              key={mapping.platformField}
              className={`grid grid-cols-[1fr_1fr_80px] px-4 py-3 items-center ${
                mapping.status === "review" ? "bg-amber-50/50 dark:bg-amber-950/10" : ""
              }`}
            >
              <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                {mapping.platformField}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 font-mono text-xs">
                {mapping.fileColumn}
              </span>
              <div className="flex items-center gap-1.5">
                {mapping.status === "matched" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-xs text-emerald-600 font-medium">Matched</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                    <span className="text-xs text-amber-600 font-medium">Review</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald-600" />
          {MAPPINGS.filter((m) => m.status === "matched").length} auto-matched
        </span>
        <span className="flex items-center gap-1.5">
          <AlertCircle className="h-3 w-3 text-amber-600" />
          {MAPPINGS.filter((m) => m.status === "review").length} needs review
        </span>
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
          onClick={onContinue}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Save mapping and continue
        </Button>
      </div>
    </div>
  );
}
