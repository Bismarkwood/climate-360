"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Shield } from "lucide-react";
import type { SignupData } from "../page";

const DEPARTMENTS = [
  "Risk Management",
  "Compliance",
  "Credit",
  "Internal Audit",
  "Sustainability / ESG",
  "Finance",
  "IT / Digital Banking",
  "Executive Office",
  "Other",
];

interface Props {
  data: SignupData;
  updateData: (fields: Partial<SignupData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepPrimaryAdmin({ data, updateData, onNext, onBack }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Assign the workspace administrator
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          This person will manage users, access controls, institution settings, and initial onboarding.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="adminName" className="text-sm text-slate-700 dark:text-slate-300">
            Full name
          </Label>
          <Input
            id="adminName"
            placeholder="Enter full name"
            value={data.adminFullName}
            onChange={(e) => updateData({ adminFullName: e.target.value })}
            className="h-11 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="adminEmail" className="text-sm text-slate-700 dark:text-slate-300">
            Work email
          </Label>
          <Input
            id="adminEmail"
            type="email"
            placeholder="name@institution.com"
            value={data.adminEmail}
            onChange={(e) => updateData({ adminEmail: e.target.value })}
            className="h-11 border-slate-200 dark:border-slate-800"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="adminJobTitle" className="text-sm text-slate-700 dark:text-slate-300">
              Job title
            </Label>
            <Input
              id="adminJobTitle"
              placeholder="e.g. Chief Risk Officer"
              value={data.adminJobTitle}
              onChange={(e) => updateData({ adminJobTitle: e.target.value })}
              className="h-11 border-slate-200 dark:border-slate-800"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm text-slate-700 dark:text-slate-300">
              Department
            </Label>
            <Select value={data.adminDepartment} onValueChange={(v) => updateData({ adminDepartment: v ?? "" })}>
              <SelectTrigger className="h-11 border-slate-200 dark:border-slate-800">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {DEPARTMENTS.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="adminPhone" className="text-sm text-slate-700 dark:text-slate-300">
            Phone number
          </Label>
          <Input
            id="adminPhone"
            type="tel"
            placeholder="+233 XX XXX XXXX"
            value={data.adminPhone}
            onChange={(e) => updateData({ adminPhone: e.target.value })}
            className="h-11 border-slate-200 dark:border-slate-800"
          />
        </div>

        {/* Security note */}
        <div className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 mt-2">
          <Shield className="h-4 w-4 text-slate-400 flex-shrink-0" />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Only verified institutional users will be granted access to this workspace.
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
