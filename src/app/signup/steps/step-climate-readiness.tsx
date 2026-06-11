"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft } from "lucide-react";
import type { SignupData } from "../page";

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function ReadinessQuestion({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
        {label}
      </p>
      <RadioGroup value={value} onValueChange={onChange} className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <div key={opt} className="flex items-center gap-2">
            <RadioGroupItem value={opt} id={`${label}-${opt}`} />
            <Label htmlFor={`${label}-${opt}`} className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer font-normal">
              {opt}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

export default function StepClimateReadiness({ data, updateData, onNext, onBack }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Tell us about your current climate-risk setup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          This helps us personalize your workspace, dashboards, reports, and implementation checklist.
        </p>
      </div>

      {/* Questions */}
      <div className="space-y-3">
        <ReadinessQuestion
          label="Does your institution currently assess climate-related financial risk?"
          value={data.assessClimateRisk}
          onChange={(v) => updateData({ assessClimateRisk: v })}
          options={["Yes", "Partially", "No"]}
        />

        <ReadinessQuestion
          label="Do you have a Board-approved implementation plan?"
          value={data.boardApprovedPlan}
          onChange={(v) => updateData({ boardApprovedPlan: v })}
          options={["Yes", "In progress", "No"]}
        />

        <ReadinessQuestion
          label="Do you currently report climate-risk exposure internally?"
          value={data.reportExposureInternally}
          onChange={(v) => updateData({ reportExposureInternally: v })}
          options={["Yes", "Partially", "No"]}
        />

        <ReadinessQuestion
          label="Do you have climate-risk data for loans or collateral?"
          value={data.climateDataForLoans}
          onChange={(v) => updateData({ climateDataForLoans: v })}
          options={["Yes", "Partially", "No"]}
        />

        <ReadinessQuestion
          label="Do you have an ESG or sustainability team?"
          value={data.esgTeam}
          onChange={(v) => updateData({ esgTeam: v })}
          options={["Yes", "No"]}
        />

        <ReadinessQuestion
          label="Have you started transition planning?"
          value={data.transitionPlanning}
          onChange={(v) => updateData({ transitionPlanning: v })}
          options={["Yes", "In progress", "No"]}
        />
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
