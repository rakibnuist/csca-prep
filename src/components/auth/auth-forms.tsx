"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  signInAction,
  requestSignupOtpAction,
  resendSignupOtpAction,
  verifySignupOtpAction,
  type AuthState,
} from "@/lib/actions/auth";
import { NATIONALITIES } from "@/lib/nationalities";
import { COUNTRIES, dialForCountryName } from "@/lib/countries";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-vermillion text-[14px] font-medium text-paper transition hover:bg-vermillion-deep disabled:opacity-70"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {pending ? "One moment…" : label}
      {!pending && <ArrowRight className="h-4 w-4" />}
    </button>
  );
}

function DemoStudentButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-paper text-[13px] font-semibold text-ink transition hover:border-vermillion/40 hover:bg-indigo-soft/40 disabled:opacity-70"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {pending ? "Signing in…" : "Continue as Demo Student (Dev)"}
    </button>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-card px-3.5 text-[14px] text-ink placeholder:text-ink-faint/70 focus:border-vermillion/50 focus:ring-2 focus:ring-vermillion/15 focus:outline-none";

const labelClass = "mb-1.5 block text-[12px] font-medium tracking-wide text-ink-soft";

export function SignInForm({ next }: { next?: string }) {
  const [state, action] = useActionState<AuthState, FormData>(signInAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4">
      <form action={action} className="space-y-4">
        {next && <input type="hidden" name="next" value={next} />}

        {state?.error && (
          <p className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/8 px-3 py-2.5 text-[12.5px] text-rose-700">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {state.error}
          </p>
        )}

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              maxLength={200}
              placeholder="••••••••"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-faint hover:text-ink"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Submit label="Sign in" />
      </form>

      {process.env.NODE_ENV !== "production" && (
        <form action={action} className="pt-1">
          {next && <input type="hidden" name="next" value={next} />}
          <input type="hidden" name="email" value="student@cscamaster.com" />
          <input type="hidden" name="password" value="password123" />
          <DemoStudentButton />
        </form>
      )}

      <p className="pt-1 text-center text-[12.5px] text-ink-soft">
        New here?{" "}
        <Link href="/sign-up" className="font-medium text-vermillion hover:underline">
          Create a free account
        </Link>
      </p>
    </div>
  );
}

function ResendButton({ cooldown }: { cooldown: number }) {
  const { pending } = useFormStatus();
  const disabled = pending || cooldown > 0;
  return (
    <button
      type="submit"
      disabled={disabled}
      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-vermillion transition hover:underline disabled:cursor-not-allowed disabled:text-ink-faint disabled:no-underline"
    >
      <RefreshCw className={`h-3.5 w-3.5 ${pending ? "animate-spin" : ""}`} />
      {pending
        ? "Sending…"
        : cooldown > 0
          ? `Resend code in ${cooldown}s`
          : "Resend verification code"}
    </button>
  );
}

export function SignUpForm({
  next,
  defaultTaught = "en",
}: {
  next?: string;
  defaultTaught?: "en" | "zh";
}) {
  const [state, requestOtp] = useActionState<AuthState, FormData>(requestSignupOtpAction, null);
  const [resendState, resendOtp] = useActionState<AuthState, FormData>(resendSignupOtpAction, null);
  const [verifyState, verifyOtp] = useActionState<AuthState, FormData>(verifySignupOtpAction, null);
  const [taught, setTaught] = useState<"en" | "zh">(defaultTaught);
  const [showPassword, setShowPassword] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);
  const [now, setNow] = useState<number>(0);

  const onCodeStep = state?.step === "code";
  const email = state?.email ?? "";
  const activeDevCode = resendState?.devCode ?? state?.devCode;
  const cooldown = cooldownUntil > now ? Math.ceil((cooldownUntil - now) / 1000) : 0;

  useEffect(() => {
    if (!onCodeStep || cooldownUntil <= 0) return;
    const t = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= cooldownUntil) {
        clearInterval(t);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [onCodeStep, cooldownUntil]);

  const stepBar = (
    <div className="mb-5 flex items-center gap-2 text-[11.5px] font-medium">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
          !onCodeStep
            ? "bg-vermillion text-white"
            : "bg-jade-soft text-jade"
        }`}
      >
        {onCodeStep ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span>1</span>}
        Account details
      </span>
      <span className="h-px w-5 bg-line-strong" aria-hidden />
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
          onCodeStep
            ? "bg-vermillion text-white"
            : "bg-paper-deep text-ink-faint"
        }`}
      >
        <span>2</span>
        Verify email
      </span>
    </div>
  );

  if (onCodeStep) {
    return (
      <div className="space-y-4">
        {stepBar}
        <form action={verifyOtp} className="space-y-4">
          <input type="hidden" name="email" value={email} />
          {next && <input type="hidden" name="next" value={next} />}

          <div className="rounded-xl border border-jade/25 bg-jade-soft/60 px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-jade">
              <MailCheck className="h-4 w-4" /> Check your inbox for the 6-digit code
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
              Sent to <strong className="text-ink">{email}</strong>. Expires in 10 minutes — if
              you don&apos;t see it within 30 seconds, check Spam or Promotions.
            </p>
          </div>

          {resendState?.notice && (
            <p className="flex items-start gap-2 rounded-lg border border-jade/25 bg-jade-soft/50 px-3 py-2 text-[12px] text-jade">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {resendState.notice}
            </p>
          )}

          {(verifyState?.error || resendState?.error || state?.error) && (
            <p className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/8 px-3 py-2.5 text-[12.5px] text-rose-700">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {verifyState?.error ?? resendState?.error ?? state?.error}
            </p>
          )}

          {activeDevCode && process.env.NODE_ENV !== "production" && (
            <p className="rounded-lg border border-line bg-paper-deep/60 px-3 py-2 text-[11px] text-ink-soft">
              Dev mode (no RESEND_API_KEY): your code is{" "}
              <strong className="text-ink">{activeDevCode}</strong>
            </p>
          )}

          <div>
            <label htmlFor="code" className={labelClass}>
              6-digit verification code
            </label>
            <input
              id="code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              autoFocus
              placeholder="••••••"
              className={`${inputClass} text-center font-mono text-[22px] tracking-[0.5em]`}
            />
          </div>

          <Submit label="Verify & start practicing" />
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <form
            action={resendOtp}
            onSubmit={() => {
              const current = Date.now();
              setNow(current);
              setCooldownUntil(current + 60_000);
            }}
          >
            <input type="hidden" name="email" value={email} />
            <ResendButton cooldown={cooldown} />
          </form>

          <button
            type="button"
            onClick={() => {
              const params = new URLSearchParams();
              if (next) params.set("next", next);
              if (defaultTaught === "zh") params.set("taught", "CN");
              const qs = params.toString();
              window.location.assign(qs ? `/sign-up?${qs}` : "/sign-up");
            }}
            className="text-[12px] text-ink-soft underline underline-offset-2 hover:text-ink"
          >
            Change email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {stepBar}
      <form
        action={requestOtp}
        onSubmit={() => {
          const current = Date.now();
          setNow(current);
          setCooldownUntil(current + 60_000);
        }}
        className="space-y-4"
      >
        {next && <input type="hidden" name="next" value={next} />}

        {state?.error && (
          <p className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/8 px-3 py-2.5 text-[12.5px] text-rose-700">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {state.error}
          </p>
        )}

        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={200}
              placeholder="At least 8 characters"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-faint hover:text-ink"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <fieldset>
          <legend className={labelClass}>Degree language track</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { value: "en", label: "English-taught", note: "Math · Physics · Chemistry" },
              { value: "zh", label: "中文授课", note: "数理化 + 专业中文" },
            ].map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-card px-3.5 py-2.5 text-[12.5px] text-ink-soft transition hover:border-line-strong has-checked:border-vermillion has-checked:bg-indigo-soft/50 has-checked:text-ink"
              >
                <input
                  type="radio"
                  name="testLanguage"
                  value={option.value}
                  className="accent-[#2563eb]"
                  defaultChecked={option.value === defaultTaught}
                  onChange={() => setTaught(option.value as "en" | "zh")}
                />
                <span>
                  <span className="block font-medium">{option.label}</span>
                  <span className="block text-[10.5px] text-ink-faint">{option.note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {taught === "zh" && (
          <fieldset>
            <legend className={labelClass}>Which stream are you applying for?</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                { value: "STEM", label: "STEM / Engineering" },
                { value: "HUMANITIES", label: "Humanities / Law" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-card px-3 py-2.5 text-[12.5px] text-ink-soft has-checked:border-vermillion has-checked:bg-indigo-soft/50 has-checked:text-ink"
                >
                  <input
                    type="radio"
                    name="track"
                    value={option.value}
                    className="accent-[#2563eb]"
                    defaultChecked={option.value === "STEM"}
                  />
                  {option.label}
                </label>
              ))}
            </div>
            <p className="mt-1 text-[10.5px] leading-relaxed text-ink-faint">
              文科 = 文科中文 + 数学 · 理科 = 理科中文 + 数学 + 物理 + 化学
            </p>
          </fieldset>
        )}

        {/* Optional profile details — never block signup */}
        <div className="rounded-xl border border-line bg-paper/70 px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => setShowOptional((v) => !v)}
            className="flex w-full items-center justify-between text-left text-[12px] font-medium text-ink-soft hover:text-ink"
          >
            <span>Add nationality &amp; WhatsApp (optional)</span>
            <ChevronDown
              className={`h-4 w-4 text-ink-faint transition-transform ${showOptional ? "rotate-180" : ""}`}
            />
          </button>

          {showOptional && (
            <div className="mt-3 space-y-3 border-t border-line pt-3">
              <div>
                <label htmlFor="nationality" className={labelClass}>
                  Nationality (optional)
                </label>
                <select
                  id="nationality"
                  name="nationality"
                  defaultValue=""
                  className={inputClass}
                  onChange={(event) => {
                    const dial = dialForCountryName(event.target.value);
                    if (!dial) return;
                    const code = document.querySelector<HTMLSelectElement>('select[name="whatsappCode"]');
                    if (code) code.value = dial;
                  }}
                >
                  <option value="">Prefer not to say</option>
                  {NATIONALITIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="whatsapp" className={labelClass}>
                  WhatsApp (optional — for exam reminders &amp; support)
                </label>
                <div className="flex gap-2">
                  <select
                    name="whatsappCode"
                    defaultValue=""
                    aria-label="Country code"
                    className="h-12 w-[7.5rem] shrink-0 rounded-xl border border-line bg-card px-2 text-[13px] text-ink focus:border-vermillion/50 focus:ring-2 focus:ring-vermillion/15 focus:outline-none"
                  >
                    <option value="">Code</option>
                    {COUNTRIES.map((country) => (
                      <option key={`${country.dial}-${country.name}`} value={country.dial}>
                        {country.name} (+{country.dial})
                      </option>
                    ))}
                  </select>
                  <input
                    id="whatsapp"
                    name="whatsappNumber"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={20}
                    placeholder="1712 345678"
                    className={`${inputClass} min-w-0 flex-1`}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <Submit label="Create free account" />

        <p className="pt-1 text-center text-[12.5px] text-ink-soft">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-medium text-vermillion hover:underline">
            Sign in
          </Link>
        </p>

        <p className="text-center text-[11px] leading-relaxed text-ink-faint">
          We&apos;ll send a quick 6-digit code to confirm your email. No credit card required.
        </p>
      </form>
    </div>
  );
}
