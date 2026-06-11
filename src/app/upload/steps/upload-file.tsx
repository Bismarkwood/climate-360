"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, FileText, Download, ChevronDown, ChevronUp, Shield } from "lucide-react";
import type { UploadCategory } from "../page";

const CATEGORY_CONFIG: Record<UploadCategory, { title: string; subtitle: string; fields: { name: string; purpose: string }[] }> = {
  "loan-portfolio": {
    title: "Upload loan portfolio",
    subtitle: "Upload an Excel or CSV file containing your institution's active loan portfolio. ClimateRisk AI will check the file before importing it.",
    fields: [
      { name: "Customer ID", purpose: "Identifies the borrower" },
      { name: "Loan ID", purpose: "Identifies the loan facility" },
      { name: "Loan amount", purpose: "Measures original exposure" },
      { name: "Outstanding balance", purpose: "Measures current exposure" },
      { name: "Loan type", purpose: "Classifies facility type" },
      { name: "Sector", purpose: "Supports transition and concentration risk" },
      { name: "Branch", purpose: "Links exposure to branch" },
      { name: "Repayment status", purpose: "Helps link risk to loan performance" },
      { name: "Maturity date", purpose: "Supports time horizon analysis" },
      { name: "Borrower location", purpose: "Supports climate-risk mapping" },
    ],
  },
  "collateral-register": {
    title: "Upload collateral register",
    subtitle: "Upload an Excel or CSV file containing your institution's pledged collateral and security records.",
    fields: [
      { name: "Collateral ID", purpose: "Identifies the asset" },
      { name: "Loan ID", purpose: "Links to loan facility" },
      { name: "Asset type", purpose: "Classifies the collateral" },
      { name: "Asset value", purpose: "Current valuation" },
      { name: "Location", purpose: "Physical risk mapping" },
      { name: "Insurance status", purpose: "Protection assessment" },
    ],
  },
  "branch-locations": {
    title: "Upload branch & ATM locations",
    subtitle: "Upload an Excel or CSV file containing your branch, ATM, and operational facility locations.",
    fields: [
      { name: "Branch ID", purpose: "Identifies the location" },
      { name: "Branch name", purpose: "Display name" },
      { name: "Address", purpose: "Physical location" },
      { name: "Region", purpose: "Geographic grouping" },
      { name: "GPS coordinates", purpose: "Precise mapping" },
      { name: "Facility type", purpose: "Branch/ATM/Office classification" },
    ],
  },
  "insurance-data": {
    title: "Upload insurance & mitigation data",
    subtitle: "Upload insurance coverage and mitigation details linked to loans or collateral.",
    fields: [
      { name: "Policy ID", purpose: "Identifies the policy" },
      { name: "Linked asset/loan", purpose: "Links coverage to exposure" },
      { name: "Coverage type", purpose: "Classifies protection" },
      { name: "Coverage amount", purpose: "Protection value" },
      { name: "Expiry date", purpose: "Coverage validity" },
    ],
  },
};

interface Props {
  category: UploadCategory;
  onBack: () => void;
  onFileUploaded: (fileName: string) => void;
}

export default function UploadFile({ category, onBack, onFileUploaded }: Props) {
  const config = CATEGORY_CONFIG[category];
  const [isDragging, setIsDragging] = useState(false);
  const [showFields, setShowFields] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setError("");
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/csv",
      "application/vnd.ms-excel",
    ];
    const validExtensions = [".xlsx", ".csv"];
    const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();

    if (!validTypes.includes(file.type) && !validExtensions.includes(ext)) {
      setError("Unsupported format. Please upload a .xlsx or .csv file.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("File exceeds 50MB. Please upload a smaller file.");
      return;
    }
    onFileUploaded(file.name);
  }, [onFileUploaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {config.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {config.subtitle}
        </p>
      </div>

      {/* Security badge */}
      <div className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 mb-6">
        <Shield className="h-3.5 w-3.5 text-emerald-600" />
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Encrypted transfer · Data used only within your institution workspace
        </span>
      </div>

      {/* Upload area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors ${
          isDragging
            ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20"
            : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <Upload className="h-5 w-5 text-slate-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Drag and drop your file here
            </p>
            <p className="text-xs text-slate-400 mt-1">or</p>
            <p className="text-sm font-medium text-blue-600 mt-1">Browse file</p>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/50 p-3 mt-4">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Accepted formats */}
      <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
        <span>Accepted formats: .xlsx, .csv</span>
        <span>Maximum file size: 50MB</span>
      </div>

      {/* Helpful links */}
      <div className="flex items-center gap-4 mt-4">
        <button className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors">
          <Download className="h-3 w-3" />
          Download template
        </button>
        <button
          onClick={() => setShowFields(!showFields)}
          className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          <FileText className="h-3 w-3" />
          View required fields
        </button>
      </div>

      {/* Collapsible required fields */}
      {showFields && (
        <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          <button
            onClick={() => setShowFields(false)}
            className="flex items-center justify-between w-full px-4 py-3 text-left bg-slate-50 dark:bg-slate-900"
          >
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Required fields</span>
            <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
          </button>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {config.fields.map((field) => (
              <div key={field.name} className="flex items-center justify-between px-4 py-2.5">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{field.name}</span>
                <span className="text-xs text-slate-400">{field.purpose}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!showFields && (
        <button
          onClick={() => setShowFields(true)}
          className="flex items-center gap-1.5 mt-3 text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ChevronDown className="h-3 w-3" />
          Show required fields
        </button>
      )}

      {/* Back */}
      <div className="mt-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="h-11 px-4 rounded-lg border-slate-200 dark:border-slate-800"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          Back to categories
        </Button>
      </div>
    </div>
  );
}
