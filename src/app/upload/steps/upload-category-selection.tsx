"use client";

import { Button } from "@/components/ui/button";
import { Shield, FileSpreadsheet, Building2, MapPin, ShieldCheck } from "lucide-react";
import type { UploadCategory, UploadState } from "../page";

const CATEGORIES = [
  {
    id: "loan-portfolio" as UploadCategory,
    title: "Loan Portfolio",
    description: "Upload active loan records to assess exposure across customers, sectors, branches, and locations.",
    requiredFor: "Portfolio risk scoring, sector exposure, concentration risk, and BOG reporting.",
    icon: FileSpreadsheet,
    required: true,
  },
  {
    id: "collateral-register" as UploadCategory,
    title: "Collateral Register",
    description: "Upload pledged assets such as properties, farms, warehouses, equipment, and other security records.",
    requiredFor: "Collateral climate-risk checks, valuation flags, insurance review, and physical risk exposure.",
    icon: Building2,
    required: true,
  },
  {
    id: "branch-locations" as UploadCategory,
    title: "Branch & ATM Locations",
    description: "Upload branch, ATM, and operational facility locations.",
    requiredFor: "Operational risk mapping, business continuity planning, and climate-event exposure.",
    icon: MapPin,
    required: true,
  },
  {
    id: "insurance-data" as UploadCategory,
    title: "Insurance & Mitigation Data",
    description: "Upload insurance coverage and mitigation details linked to loans or collateral.",
    requiredFor: "Understanding whether high-risk assets are protected.",
    icon: ShieldCheck,
    required: false,
  },
];

interface Props {
  state: UploadState;
  onSelectCategory: (category: UploadCategory) => void;
}

export default function UploadCategorySelection({ state, onSelectCategory }: Props) {
  const requiredCategories = CATEGORIES.filter((c) => c.required);
  const optionalCategories = CATEGORIES.filter((c) => !c.required);
  const allRequiredDone = requiredCategories.every(
    (c) => state.categories[c.id] === "completed"
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Secure file upload setup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Upload your institution&apos;s approved data files to begin climate-risk assessment. Each file will be validated, mapped, and checked for quality before import.
        </p>
      </div>

      {/* Security notice */}
      <div className="flex items-start gap-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 mb-8">
        <Shield className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Bank-grade data intake</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Your files will be processed securely and used only for climate-risk scoring, portfolio monitoring, and regulatory reporting within your institution workspace.
          </p>
        </div>
      </div>

      {/* Question */}
      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
        What type of data would you like to upload first?
      </p>

      {/* Required categories */}
      <div className="mb-6">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
          Required to begin
        </p>
        <div className="space-y-3">
          {requiredCategories.map((cat) => {
            const Icon = cat.icon;
            const status = state.categories[cat.id];
            return (
              <div
                key={cat.id}
                className={`rounded-lg border p-4 ${
                  status === "completed"
                    ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0 ${
                    status === "completed"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {cat.title}
                      </p>
                      {status === "completed" && (
                        <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded">
                          Uploaded
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {cat.description}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      <span className="font-medium">Required for:</span> {cat.requiredFor}
                    </p>
                    <Button
                      onClick={() => onSelectCategory(cat.id)}
                      className="mt-3 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-md px-3"
                    >
                      {status === "completed" ? "Re-upload" : `Upload ${cat.title.toLowerCase()}`}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional categories */}
      <div className="mb-8">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
          Optional but recommended
        </p>
        <div className="space-y-3">
          {optionalCategories.map((cat) => {
            const Icon = cat.icon;
            const status = state.categories[cat.id];
            return (
              <div
                key={cat.id}
                className={`rounded-lg border p-4 ${
                  status === "completed"
                    ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0 ${
                    status === "completed"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {cat.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {cat.description}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      <span className="font-medium">Useful for:</span> {cat.requiredFor}
                    </p>
                    <Button
                      onClick={() => onSelectCategory(cat.id)}
                      className="mt-3 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-md px-3"
                    >
                      {status === "completed" ? "Re-upload" : "Upload insurance data"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continue to review */}
      {allRequiredDone && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
          <a href="/signup">
            <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg">
              Continue to review
            </Button>
          </a>
        </div>
      )}
    </div>
  );
}
