"use client";

import { Button } from "@/components/ui/button";
import { Globe, Clock, CheckCircle2, Building2, Mail } from "lucide-react";

export default function StepUnderReview() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-950 p-6">
      <div className="w-full max-w-md text-center">
        {/* Brand */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
            <Globe className="h-4 w-4 text-white dark:text-slate-900" />
          </div>
          <span className="text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
            ClimateRisk AI
          </span>
        </div>

        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>

        {/* Header */}
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Your workspace request has been received
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
          Our team will verify your institution details and contact the nominated administrator to complete setup.
        </p>

        {/* Status card */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 mb-8 text-left">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Status
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5">
              <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-medium text-amber-700 dark:text-amber-400">Under Review</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Clock className="h-4 w-4 text-slate-400" />
            <span>Estimated response time: 24–48 hours</span>
          </div>
        </div>

        {/* What happens next */}
        <div className="text-left mb-8">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
            What happens next
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/30 flex-shrink-0">
                <Building2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  We verify your institution and administrator details.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/30 flex-shrink-0">
                <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  We configure your ClimateRisk AI workspace.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/30 flex-shrink-0">
                <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Your administrator receives access and onboarding instructions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <a href="/login">
            <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg">
              Return to login
            </Button>
          </a>
          <a href="#">
            <Button variant="outline" className="w-full h-11 rounded-lg border-slate-200 dark:border-slate-800 mt-3">
              Contact support
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
