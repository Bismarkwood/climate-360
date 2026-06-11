"use client";

import { useEffect, useState } from "react";
import { Shield, Loader2, Check } from "lucide-react";

const VALIDATION_STEPS = [
  "Checking file format...",
  "Reading column structure...",
  "Checking required fields...",
  "Reviewing missing values...",
  "Checking duplicate records...",
  "Assessing location quality...",
  "Preparing validation summary...",
];

interface Props {
  fileName: string;
  onComplete: () => void;
}

export default function UploadValidation({ fileName, onComplete }: Props) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= VALIDATION_STEPS.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/30 mx-auto mb-4">
          <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          Checking your file
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Validating <span className="font-medium text-slate-700 dark:text-slate-300">{fileName}</span>
        </p>
      </div>

      {/* Progress steps */}
      <div className="w-full max-w-sm space-y-3">
        {VALIDATION_STEPS.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <div className={`flex h-5 w-5 items-center justify-center rounded-full flex-shrink-0 ${
              index < currentStepIndex
                ? "bg-emerald-100 dark:bg-emerald-900/30"
                : index === currentStepIndex
                ? "bg-blue-100 dark:bg-blue-900/30"
                : "bg-slate-100 dark:bg-slate-800"
            }`}>
              {index < currentStepIndex ? (
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              ) : index === currentStepIndex ? (
                <Loader2 className="h-3 w-3 text-blue-600 animate-spin" />
              ) : (
                <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
              )}
            </div>
            <span className={`text-sm ${
              index <= currentStepIndex
                ? "text-slate-700 dark:text-slate-300"
                : "text-slate-400 dark:text-slate-500"
            }`}>
              {step}
            </span>
          </div>
        ))}
      </div>

      {/* Security note */}
      <div className="flex items-center gap-2 mt-8">
        <Shield className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-xs text-slate-400">
          Secure validation in progress
        </span>
      </div>
    </div>
  );
}
