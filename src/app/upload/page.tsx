"use client";

import { useState } from "react";
import { Globe, Shield } from "lucide-react";
import UploadCategorySelection from "./steps/upload-category-selection";
import UploadFile from "./steps/upload-file";
import UploadValidation from "./steps/upload-validation";
import UploadValidationResult from "./steps/upload-validation-result";
import UploadFieldMapping from "./steps/upload-field-mapping";
import UploadDataQualityReview from "./steps/upload-data-quality-review";
import UploadImportComplete from "./steps/upload-import-complete";

export type UploadCategory = "loan-portfolio" | "collateral-register" | "branch-locations" | "insurance-data";

export type CategoryStatus = "not-started" | "in-progress" | "completed";

export type UploadState = {
  categories: Record<UploadCategory, CategoryStatus>;
  currentCategory: UploadCategory | null;
  currentSubStep: number; // 1=category select, 2=upload file, 3=validating, 4=validation result, 5=field mapping, 6=quality review, 7=import complete
  uploadedFileName: string;
};

const initialUploadState: UploadState = {
  categories: {
    "loan-portfolio": "not-started",
    "collateral-register": "not-started",
    "branch-locations": "not-started",
    "insurance-data": "not-started",
  },
  currentCategory: null,
  currentSubStep: 1,
  uploadedFileName: "",
};

export default function UploadPage() {
  const [state, setState] = useState<UploadState>(initialUploadState);

  const selectCategory = (category: UploadCategory) => {
    setState((prev) => ({
      ...prev,
      currentCategory: category,
      currentSubStep: 2,
      categories: { ...prev.categories, [category]: "in-progress" },
    }));
  };

  const goToSubStep = (step: number) => {
    setState((prev) => ({ ...prev, currentSubStep: step }));
  };

  const setFileName = (name: string) => {
    setState((prev) => ({ ...prev, uploadedFileName: name }));
  };

  const completeCategory = () => {
    setState((prev) => ({
      ...prev,
      categories: { ...prev.categories, [prev.currentCategory!]: "completed" },
      currentCategory: null,
      currentSubStep: 1,
    }));
  };

  const backToCategories = () => {
    setState((prev) => ({ ...prev, currentCategory: null, currentSubStep: 1 }));
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Left sidebar */}
      <div className="hidden lg:flex lg:w-[280px] xl:w-[320px] flex-col bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-8">
        <div className="flex items-center gap-2.5 mb-12">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
            <Globe className="h-4 w-4 text-white dark:text-slate-900" />
          </div>
          <span className="text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
            ClimateRisk AI
          </span>
        </div>

        {/* Upload info */}
        <div className="flex-1">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-4">
            Secure File Upload
          </p>
          <div className="space-y-2">
            {[
              { id: "loan-portfolio" as UploadCategory, label: "Loan Portfolio", required: true },
              { id: "collateral-register" as UploadCategory, label: "Collateral Register", required: true },
              { id: "branch-locations" as UploadCategory, label: "Branch & ATM Locations", required: true },
              { id: "insurance-data" as UploadCategory, label: "Insurance Data", required: false },
            ].map((cat) => (
              <div
                key={cat.id}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm ${
                  state.currentCategory === cat.id
                    ? "bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
                    : state.categories[cat.id] === "completed"
                    ? "text-slate-700 dark:text-slate-300"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <div
                  className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${
                    state.categories[cat.id] === "completed"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : state.currentCategory === cat.id
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-400"
                  }`}
                >
                  {state.categories[cat.id] === "completed" ? "✓" : ""}
                </div>
                <span>{cat.label}</span>
                {!cat.required && (
                  <span className="ml-auto text-[10px] text-slate-400">Optional</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-8">
          <Shield className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-xs text-slate-400">
            Bank-grade secure data intake
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-start justify-center p-6 sm:p-10 lg:p-16 overflow-y-auto">
        <div className="w-full max-w-2xl">
          {state.currentSubStep === 1 && (
            <UploadCategorySelection
              state={state}
              onSelectCategory={selectCategory}
            />
          )}
          {state.currentSubStep === 2 && state.currentCategory && (
            <UploadFile
              category={state.currentCategory}
              onBack={backToCategories}
              onFileUploaded={(name) => {
                setFileName(name);
                goToSubStep(3);
              }}
            />
          )}
          {state.currentSubStep === 3 && (
            <UploadValidation
              fileName={state.uploadedFileName}
              onComplete={() => goToSubStep(4)}
            />
          )}
          {state.currentSubStep === 4 && (
            <UploadValidationResult
              onContinue={() => goToSubStep(5)}
              onReplace={() => goToSubStep(2)}
            />
          )}
          {state.currentSubStep === 5 && (
            <UploadFieldMapping
              onContinue={() => goToSubStep(6)}
              onBack={() => goToSubStep(4)}
            />
          )}
          {state.currentSubStep === 6 && (
            <UploadDataQualityReview
              onImport={() => goToSubStep(7)}
              onBack={() => goToSubStep(5)}
            />
          )}
          {state.currentSubStep === 7 && (
            <UploadImportComplete
              category={state.currentCategory!}
              onUploadAnother={completeCategory}
            />
          )}
        </div>
      </div>
    </div>
  );
}
