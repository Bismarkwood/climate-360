"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Pencil, Loader2 } from "lucide-react";
import { useState } from "react";
import type { SignupData } from "../page";

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onSubmit: () => void;
  onBack: () => void;
  goToStep: (step: number) => void;
}

function ReviewSection({
  title,
  step,
  goToStep,
  children,
}: {
  title: string;
  step: number;
  goToStep: (step: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
        <button
          onClick={() => goToStep(step)}
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          <Pencil className="h-3 w-3" />
          Edit
        </button>
      </div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-xs font-medium text-slate-700 dark:text-slate-300 text-right max-w-[60%]">
        {value || "—"}
      </span>
    </div>
  );
}

export default function StepReview({ data, updateData, onSubmit, onBack, goToStep }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onSubmit();
  };

  const dataPreferenceLabel =
    data.dataPreference === "file-upload"
      ? "Secure File Upload"
      : data.dataPreference === "api-integration"
      ? "API Integration"
      : data.dataPreference === "guided-setup"
      ? "Guided Setup Support"
      : "—";

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Review your institution setup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Please confirm the details below before submitting your workspace request.
        </p>
      </div>

      {/* Review sections */}
      <div className="space-y-3">
        <ReviewSection title="Institution Details" step={1} goToStep={goToStep}>
          <ReviewItem label="Name" value={data.institutionName} />
          <ReviewItem label="Type" value={data.institutionType} />
          <ReviewItem label="Country" value={data.country} />
          <ReviewItem label="Location" value={data.headOfficeLocation} />
          <ReviewItem label="Website" value={data.officialWebsite} />
          <ReviewItem label="Email domain" value={data.emailDomain} />
        </ReviewSection>

        <ReviewSection title="Regulatory Profile" step={2} goToStep={goToStep}>
          <ReviewItem label="BOG regulated" value={data.bogRegulated} />
          <ReviewItem label="Licence number" value={data.licenceNumber} />
          <ReviewItem label="Reporting category" value={data.reportingCategory} />
          <ReviewItem label="Regulatory dept" value={data.regulatoryContactDept} />
          <ReviewItem label="Timeline" value={data.implementationTimeline} />
        </ReviewSection>

        <ReviewSection title="Primary Administrator" step={3} goToStep={goToStep}>
          <ReviewItem label="Name" value={data.adminFullName} />
          <ReviewItem label="Email" value={data.adminEmail} />
          <ReviewItem label="Title" value={data.adminJobTitle} />
          <ReviewItem label="Department" value={data.adminDepartment} />
          <ReviewItem label="Phone" value={data.adminPhone} />
          <ReviewItem label="Login method" value={data.adminLoginMethod} />
        </ReviewSection>

        <ReviewSection title="Climate Risk Readiness" step={4} goToStep={goToStep}>
          <ReviewItem label="Assesses climate risk" value={data.assessClimateRisk} />
          <ReviewItem label="Board-approved plan" value={data.boardApprovedPlan} />
          <ReviewItem label="Internal reporting" value={data.reportExposureInternally} />
          <ReviewItem label="Climate data" value={data.climateDataForLoans} />
          <ReviewItem label="ESG team" value={data.esgTeam} />
          <ReviewItem label="Transition planning" value={data.transitionPlanning} />
        </ReviewSection>

        <ReviewSection title="Data Connection" step={5} goToStep={goToStep}>
          <ReviewItem label="Preference" value={dataPreferenceLabel} />
        </ReviewSection>
      </div>

      {/* Confirmation */}
      <div className="space-y-3 mt-6">
        <div className="flex items-start gap-2.5">
          <Checkbox
            id="confirmAuth"
            checked={data.confirmAuthorized}
            onCheckedChange={(checked) => updateData({ confirmAuthorized: checked === true })}
            className="mt-0.5"
          />
          <Label htmlFor="confirmAuth" className="text-xs text-slate-600 dark:text-slate-400 cursor-pointer font-normal leading-relaxed">
            I confirm that I am authorized to request access on behalf of this institution.
          </Label>
        </div>
        <div className="flex items-start gap-2.5">
          <Checkbox
            id="confirmVerify"
            checked={data.confirmVerification}
            onCheckedChange={(checked) => updateData({ confirmVerification: checked === true })}
            className="mt-0.5"
          />
          <Label htmlFor="confirmVerify" className="text-xs text-slate-600 dark:text-slate-400 cursor-pointer font-normal leading-relaxed">
            I understand that access is subject to institutional verification.
          </Label>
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
          onClick={handleSubmit}
          disabled={!data.confirmAuthorized || !data.confirmVerification || isSubmitting}
          className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </span>
          ) : (
            "Submit workspace request"
          )}
        </Button>
      </div>
    </div>
  );
}
