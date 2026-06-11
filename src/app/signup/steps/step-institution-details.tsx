"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SignupData } from "../page";

const INSTITUTION_TYPES = [
  "Universal Bank",
  "Rural/Community Bank",
  "Savings and Loans",
  "Microfinance Institution",
  "Financial Holding Company",
  "Development Finance Institution",
  "Mortgage Finance Company",
  "Leasing Company",
  "Other Regulated Financial Institution",
];

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onNext: () => void;
}

export default function StepInstitutionDetails({ data, updateData, onNext }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Create your institution workspace
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Set up your institution&apos;s ClimateRisk AI workspace for climate-risk monitoring, reporting, and regulatory readiness.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="institutionName" className="text-sm text-slate-700 dark:text-slate-300">
            Institution name
          </Label>
          <Input
            id="institutionName"
            placeholder="e.g. Ghana Commercial Bank"
            value={data.institutionName}
            onChange={(e) => updateData({ institutionName: e.target.value })}
            className="h-12 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm text-slate-700 dark:text-slate-300">
            Institution type
          </Label>
          <Select value={data.institutionType} onValueChange={(v) => updateData({ institutionType: v ?? "" })}>
            <SelectTrigger className="h-12 w-full border-slate-200 dark:border-slate-800">
              <SelectValue placeholder="Select institution type" />
            </SelectTrigger>
            <SelectContent>
              {INSTITUTION_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="headOffice" className="text-sm text-slate-700 dark:text-slate-300">
            Head office location
          </Label>
          <Input
            id="headOffice"
            placeholder="City or GhanaPost GPS"
            value={data.headOfficeLocation}
            onChange={(e) => updateData({ headOfficeLocation: e.target.value })}
            className="h-12 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="website" className="text-sm text-slate-700 dark:text-slate-300">
            Official website
          </Label>
          <Input
            id="website"
            placeholder="https://www.institution.com.gh"
            value={data.officialWebsite}
            onChange={(e) => updateData({ officialWebsite: e.target.value })}
            className="h-12 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="emailDomain" className="text-sm text-slate-700 dark:text-slate-300">
            Institution email domain
          </Label>
          <Input
            id="emailDomain"
            placeholder="e.g. institution.com.gh"
            value={data.emailDomain}
            onChange={(e) => updateData({ emailDomain: e.target.value })}
            className="h-12 border-slate-200 dark:border-slate-800"
          />
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8">
        <Button
          onClick={onNext}
          className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
