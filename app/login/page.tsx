"use client";

import Image from "next/image";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("john.doe@inkomoko.org");
  const [password, setPassword] = useState("••••••••");

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="bg-white flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3">
            <Image src="/brand/inkomoko-logo.png" alt="Inkomoko" width={150} height={40} className="h-8 w-auto" priority />
            <Badge tone="orange" className="ml-auto hidden sm:inline-flex">
              <Sparkles size={14} /> Intelligence Suite
            </Badge>
          </div>

          <h1 className="mt-10 text-3xl font-semibold tracking-tight text-inkomoko-blue">Welcome back</h1>
          <p className="mt-2 text-sm text-inkomoko-muted">
            Sign in to access impact measurement, early warning forecasts, scenario stress testing, and advisory insights.
          </p>

          <div className="mt-8 space-y-4">
            <label className="block">
              <div className="text-sm font-medium text-inkomoko-text">Email</div>
              <input
                className="mt-2 w-full rounded-xl border border-inkomoko-border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-inkomoko-orange/25"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="name@organization.org"
              />
            </label>

            <label className="block">
              <div className="text-sm font-medium text-inkomoko-text">Password</div>
              <input
                className="mt-2 w-full rounded-xl border border-inkomoko-border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-inkomoko-orange/25"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter your password"
              />
            </label>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-inkomoko-muted">
                <input type="checkbox" className="rounded border-inkomoko-border" defaultChecked />
                Remember for 30 days
              </label>
              <button className="text-sm font-medium text-inkomoko-blueSoft hover:underline">Forgot password</button>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={async () => {
                await login(email, password);
              }}
            >
              Sign in
            </Button>

            <div className="mt-4 rounded-2xl border border-inkomoko-border bg-inkomoko-bg p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-inkomoko-blue">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">Secure access</div>
                  <div className="text-xs text-inkomoko-muted mt-1">
                    Access is governed by role-based policies, audit trails, and traceable reporting across countries and programs.
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="mt-0.5 text-inkomoko-orange">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">Decision-ready insights</div>
                  <div className="text-xs text-inkomoko-muted mt-1">
                    Forecasts and narratives are framed for action—prioritizing interventions and safeguarding livelihoods.
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-inkomoko-muted mt-6">
              By signing in, you agree to organizational data governance policies and responsible AI usage guidelines.
            </p>
          </div>
        </div>
      </div>

      <div className="relative hidden lg:block">
        <Image src="/brand/hero.png" alt="Inkomoko field context" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-tr from-inkomoko-blue/80 via-inkomoko-blue/30 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10">
          <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-6 text-white shadow-soft">
            <div className="text-xs uppercase tracking-wider text-white/80">Operational readiness</div>
            <div className="mt-2 text-2xl font-semibold leading-tight">
              Early warning signals, scenario stress tests, and advisory pathways—aligned to governance and donor transparency.
            </div>
            <div className="mt-3 text-sm text-white/85">
              Monitor portfolio health across programs and countries, with explainable forecasts and exportable reporting.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
