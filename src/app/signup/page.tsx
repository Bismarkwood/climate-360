"use client";

import { useState } from "react";
import { Globe, Shield, Check } from "lucide-react";
import StepInstitutionDetails from "./steps/step-institution-details";
import StepRegulatoryProfile from "./steps/step-regulatory-profile";
import StepPrimaryAdmin from "./steps/step-primary-admin";
import StepClimateReadiness from "./steps/step-climate-readiness";
import StepDataIntegration from "./steps/step-data-integration";
import StepReview from "./steps/step-review";
import StepUnderReview from "./steps/step-under-review";

const STEPS = [
  { id: 1, label: "Institution" },
  { id: 2, label: "Regulatory" },
  { id: 3, label: "Administrator" },
  { id: 4, label: "Readiness" },
  { id: 5, label: "Data Setup" },
  { id: 6, label: "Review" },
];

export type SignupData = {
  // Step 1
  institutionName: string;
  institutionType: string;
  country: string;
  headOfficeLocation: string;
  officialWebsite: string;
  emailDomain: string;
  // Step 2
  bogRegulated: string;
  licenceNumber: string;
  reportingCategory: string;
  regulatoryContactDept: string;
  implementationTimeline: string;
  // Step 3
  adminFullName: string;
  adminEmail: string;
  adminJobTitle: string;
  adminDepartment: string;
  adminPhone: string;
  adminLoginMethod: string;
  // Step 4
  assessClimateRisk: string;
  boardApprovedPlan: string;
  reportExposureInternally: string;
  climateDataForLoans: string;
  esgTeam: string;
  transitionPlanning: string;
  // Step 5
  dataPreference: string;
  // Step 6
  confirmAuthorized: boolean;
  confirmVerification: boolean;
};

const initialData: SignupData = {
  institutionName: "",
  institutionType: "",
  country: "Ghana",
  headOfficeLocation: "",
  officialWebsite: "",
  emailDomain: "",
  bogRegulated: "",
  licenceNumber: "",
  reportingCategory: "",
  regulatoryContactDept: "",
  implementationTimeline: "",
  adminFullName: "",
  adminEmail: "",
  adminJobTitle: "",
  adminDepartment: "",
  adminPhone: "",
  adminLoginMethod: "",
  assessClimateRisk: "",
  boardApprovedPlan: "",
  reportExposureInternally: "",
  climateDataForLoans: "",
  esgTeam: "",
  transitionPlanning: "",
  dataPreference: "",
  confirmAuthorized: false,
  confirmVerification: false,
};

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<SignupData>(initialData);

  const updateData = (fields: Partial<SignupData>) => {
    setData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, 7));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));
  const goToStep = (step: number) => {
    if (step < currentStep) setCurrentStep(step);
  };

  // Step 7 is the final "under review" page
  if (currentStep === 7) {
    return <StepUnderReview />;
  }

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Left Panel - Steps */}
      <div className="hidden lg:flex lg:w-[280px] xl:w-[320px] flex-col bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-8">
        {/* Brand */}
        <div className="flex items-center gap-2.5 mb-12">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
            <Globe className="h-4 w-4 text-white dark:text-slate-900" />
          </div>
          <span className="text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
            ClimateRisk AI
          </span>
        </div>

        {/* Stepper */}
        <nav className="flex-1">
          <ol className="space-y-2">
            {STEPS.map((step) => (
              <li key={step.id}>
                <button
                  onClick={() => goToStep(step.id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-left transition-colors ${
                    step.id === currentStep
                      ? "bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700"
                      : step.id < currentStep
                      ? "hover:bg-white/60 dark:hover:bg-slate-800/60 cursor-pointer"
                      : "opacity-50 cursor-default"
                  }`}
                  disabled={step.id > currentStep}
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                      step.id < currentStep
                        ? "bg-blue-600 text-white"
                        : step.id === currentStep
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {step.id < currentStep ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      step.id === currentStep
                        ? "text-slate-900 dark:text-white"
                        : step.id < currentStep
                        ? "text-slate-700 dark:text-slate-300"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* Security note */}
        <div className="flex items-center gap-2 mt-8">
          <Shield className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-xs text-slate-400">
            Secure institutional onboarding
          </span>
        </div>
      </div>

      {/* Right Panel - Form Content */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-lg">
          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
              <Globe className="h-4 w-4 text-white dark:text-slate-900" />
            </div>
            <span className="text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
              ClimateRisk AI
            </span>
          </div>

          {/* Mobile step indicator */}
          <div className="lg:hidden flex items-center gap-1 mb-6">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`h-1.5 flex-1 rounded-full ${
                  step.id <= currentStep ? "bg-blue-600" : "bg-slate-200 dark:bg-slate-700"
                }`}
              />
            ))}
          </div>

          {/* Step content */}
          {currentStep === 1 && (
            <StepInstitutionDetails data={data} updateData={updateData} onNext={nextStep} />
          )}
          {currentStep === 2 && (
            <StepRegulatoryProfile data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
          )}
          {currentStep === 3 && (
            <StepPrimaryAdmin data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
          )}
          {currentStep === 4 && (
            <StepClimateReadiness data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
          )}
          {currentStep === 5 && (
            <StepDataIntegration data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
          )}
          {currentStep === 6 && (
            <StepReview data={data} updateData={updateData} onSubmit={nextStep} onBack={prevStep} goToStep={setCurrentStep} />
          )}

          {/* Login link */}
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-8">
            Already have a workspace?{" "}
            <a href="/login" className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
