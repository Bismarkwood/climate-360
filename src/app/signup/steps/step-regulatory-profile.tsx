"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import type { SignupData } from "../page";

const REGULATORY_DEPTS = [
  "Risk Management",
  "Compliance",
  "Finance",
  "Internal Audit",
  "Sustainability / ESG",
  "Executive Office",
  "Other",
];

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepRegulatoryProfile({ data, updateData, onNext, onBack }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Confirm regulatory profile
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          This helps us configure your workspace according to the right reporting and compliance requirements.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-sm text-slate-700 dark:text-slate-300">
            Bank of Ghana regulated entity?
          </Label>
          <Select value={data.bogRegulated} onValueChange={(v) => updateData({ bogRegulated: v ?? "" })}>
            <SelectTrigger className="h-12 border-slate-200 dark:border-slate-800">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Yes">Yes</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="licence" className="text-sm text-slate-700 dark:text-slate-300">
            Licence or registration number
          </Label>
          <Input
            id="licence"
            placeholder="Enter licence number"
            value={data.licenceNumber}
            onChange={(e) => updateData({ licenceNumber: e.target.value })}
            className="h-12 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm text-slate-700 dark:text-slate-300">
            Primary regulatory contact department
          </Label>
          <Select value={data.regulatoryContactDept} onValueChange={(v) => updateData({ regulatoryContactDept: v ?? "" })}>
            <SelectTrigger className="h-12 border-slate-200 dark:border-slate-800">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {REGULATORY_DEPTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Help note */}
        <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 p-3 mt-2">
          <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
            Banks are expected to align by 31 December 2025. SDIs and NBFIs are expected to align by 31 December 2026. The platform will configure reminders and milestones accordingly.
          </p>
        </div>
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
          onClick={onNext}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
