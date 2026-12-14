import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/auth/auth-forms";
import { getCurrentUser } from "@/lib/auth";
import { parseTrack, trackLink } from "@/lib/tracks";

export const metadata: Metadata = {
  title: "Create your free account",
  description:
    "Create a free CSCA Master account: two attempts on 25 papers (five per subject), topic drills and the syllabus explorer.",
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; taught?: string }>;
}) {
  // Same DB-backed check as /sign-in: never redirect a stale/revoked session.
  const user = await getCurrentUser();
  if (user) {
    redirect(user.status === "APPROVED" ? trackLink("/app/dashboard", parseTrack(user.teachingTrack) ?? "EN") : "/pending");
  }

  const { next, taught } = await searchParams;
  const defaultTaught = parseTrack(taught) === "CN" ? "zh" : "en";

  return (
    <div>
      <div className="inline-flex items-center gap-1.5 rounded-full border border-jade/30 bg-jade-soft px-3 py-1 text-[11px] font-semibold text-jade">
        Free forever · 30-second setup · No card
      </div>
      <h1 className="display-md mt-3.5 text-ink">Create your free CSCA account</h1>
      <p className="mt-2 mb-6 text-[13.5px] leading-relaxed text-ink-soft">
        Unlock 25 full timed mocks (5 per subject), 21 official past papers in Study mode, and
        instant topic-level diagnostics.
      </p>

      <SignUpForm next={next} defaultTaught={defaultTaught} />
    </div>
  );
}
