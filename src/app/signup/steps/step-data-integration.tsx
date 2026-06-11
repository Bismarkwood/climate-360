"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, Plug, Headphones, Check } from "lucide-react";
import type { SignupData } from "../page";

const OPTIONS = [
  {
    id: "file-upload",
    title: "Secure File Upload",
    description: "Upload approved Excel or CSV files from your loan, collateral, branch, and risk teams.",
    detail: "Best for institutions that want to start quickly with existing portfolio data.",
    icon: Upload,
    features: [
      "Loan portfolio upload",
      "Collateral records upload",
      "Branch location upload",
      "Data quality checks",
      "Geocoding support",
    ],
  },
  {
    id: "api-integration",
    title: "API Integration",
    description: "Best for institutions with existing core banking, loan, or risk systems.",
    detail: "",
    icon: Plug,
    features: [
      "Core banking integration",
      "Loan management integration",
      "Collateral system integration",
      "Risk system integration",
      "Scheduled data sync",
    ],
  },
  {
    id: "guided-setup",
    title: "Guided Setup Support",
    description: "Best for institutions that need help preparing their data.",
    detail: "",
    icon: Headphones,
    features: [
      "Data readiness review",
      "Field mapping support",
      "Climate-risk data gap assessment",
      "Integration planning session",
    ],
  },
];

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepDataIntegration({ data, updateData, onNext, onBack }: Props) {
  const handleContinue = () => {
    if (data.dataPreference === "file-upload") {
      window.location.href = "/upload";
    } else {
      onNext();
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Choose how your institution will connect data
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          You can start simple with secure file uploads or connect directly to your existing systems.
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = data.dataPreference === option.id;

          return (
            <button
              key={option.id}
              onClick={() => updateData({ dataPreference: option.id })}
              className={`w-full text-left rounded-lg border p-4 transition-all ${
                isSelected
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-500"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0 ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {option.title}
                    </p>
                    {isSelected && (
                      <span className="text-[10px] font-medium text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-1.5 py-0.5 rounded">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {option.description}
                  </p>
                  {isSelected && option.id === "file-upload" && (
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      You will start by uploading approved institutional files such as loan portfolio, collateral register, branch locations, and insurance data. Each file will be validated and mapped before import.
                    </p>
                  )}
                  {!isSelected && (
                    <ul className="mt-2.5 space-y-1">
                      {option.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <Check className="h-3 w-3 text-slate-400 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* CTAs */}
      <div className="flex items-center gap-3 mt-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="h-11 px-4 rounded-lg border-slate-200 dark:border-slate-800"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          Back
        </Button>
        <Button
          onClick={handleContinue}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
