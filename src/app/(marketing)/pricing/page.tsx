import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CreditCard, Globe2, Minus, ShieldCheck, Sparkles } from "lucide-react";
import { Eyebrow, Pill, SectionHead } from "@/components/site/section";
import { BangladeshPartnerBanner } from "@/components/site/bangladesh-partner-banner";
import { ProCta } from "@/components/site/pro-cta";
import { Faq } from "@/components/site/faq";
import { JsonLd } from "@/components/seo/jsonld";
import { pageMetadata } from "@/lib/seo";
import { PAPER_STATS, SITTABLE_PAPERS } from "@/lib/paper-stats";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — free CSCA practice, Pro when you need the reps",
  description:
    "CSCA Master is free to start: 50 sittings across the 25 free papers, every topic drill, the syllabus, tips and the requirements guide. Pro adds unlimited attempts and adaptive planning; Institute seats cover a whole cohort by invoice.",
  path: "/pricing",
  keywords: [
    "CSCA prep pricing",
    "CSCA free mock test",
    "CSCA Pro plan",
    "CSCA Master pricing",
  ],
});

const COMPARISON = [
  {
    feature: "Original mock papers (5)",
    free: "2 attempts each",
    pro: "Unlimited",
  },
  {
    feature: "Practice sets (150)",
    free: "2 attempts on sets 01–04 per subject",
    pro: "Unlimited",
  },
  {
    feature: "Official past papers & review sets (21)",
    free: "Study mode — read the working",
    pro: "Study + sit on the clock",
  },
  { feature: "Concept lessons (54 topics)", free: true, pro: true },
  { feature: `Topic drills (${PAPER_STATS.questions.toLocaleString()} questions)`, free: true, pro: true },
  { feature: "Quick 10-question drill", free: true, pro: true },
  { feature: "Smart review queue", free: true, pro: true },
  { feature: "Score, percentile estimate & topic breakdown", free: true, pro: true },
  { feature: "Attempt history", free: "Last 10", pro: "Full" },
  { feature: "Study plan", free: "12-step checklist", pro: "Weak-topic adaptive" },
  { feature: "Syllabus, dates, requirements & scholarships guides", free: true, pro: true },
  { feature: "Priority support", free: false, pro: true },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is the free tier actually usable?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Because a student who cannot afford a course is exactly who the CSCA is supposed to help. Free accounts get every drill, every explanation, two attempts on 25 papers (five per subject) and free study access to every official past paper.",
              },
            },
            {
              "@type": "Question",
              name: "Is Pro a subscription?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. It is one payment per admission cycle. If you defer to the next intake, you get the next cycle free.",
              },
            },
            {
              "@type": "Question",
              name: "How does institute billing work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "One invoice or purchase order per cohort, priced per seat and dropping with volume. We issue one Pro activation code per student seat so your cohort redeems Pro directly on Billing without per-student checkout.",
              },
            },
            {
              "@type": "Question",
              name: "Can I get a refund?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes: 14 days, no questions, even if you have used the papers. Email us and we refund in full.",
              },
            },
          ],
        }}
      />
      <section className="border-b border-line bg-white">
        <div className="shell py-14 text-center sm:py-20">
          <Eyebrow className="justify-center">Simple one-time pricing</Eyebrow>
          <h1 className="display-lg mx-auto mt-4 max-w-2xl text-balance">
            Free to practise. Pro costs less than ¼ of one exam retake.
          </h1>
          <p className="lead mx-auto mt-5 max-w-xl">
            One official CSCA sitting costs CNY 450–700. Pro is a single{" "}
            <strong className="font-semibold text-ink">¥99 (≈ $14 USD)</strong> payment for your
            entire admission cycle — no monthly subscription, 14-day full refund.
          </p>
        </div>
      </section>

      <section className="shell py-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.08fr_0.92fr] lg:items-stretch">
          <div className="panel flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Free</p>
                <Pill>Forever</Pill>
              </div>
              <p className="mt-3 font-display text-4xl font-bold text-ink">
                ¥0 <span className="text-base font-normal text-ink-faint">/ $0</span>
              </p>
              <p className="mt-1 text-[12px] text-ink-soft">No card. No trial timer. 30-second signup.</p>

              <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
                {[
                  "2 attempts on each of the 5 original mock papers",
                  "2 attempts on practice sets 01–04 of every subject (5 free mocks/subject)",
                  "All 21 official & review papers — study mode, free",
                  "All 54 concept lessons and every topic drill",
                  "Smart review queue",
                  "Score, percentile estimate and topic breakdown",
                  "Syllabus, exam dates, requirements and scholarships guides",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/sign-up"
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-ink text-[13px] font-semibold text-paper transition hover:bg-ink/85"
            >
              Create free account
            </Link>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-vermillion bg-gradient-to-b from-indigo-soft/60 via-white to-white p-6 shadow-[var(--shadow-lift)]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-vermillion uppercase">
                  Pro · One-time payment
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-vermillion px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                  <Sparkles className="h-3 w-3" /> Recommended
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <p className="font-display text-4xl font-bold text-ink">
                  ¥99 <span className="text-base font-normal text-ink-faint">/ intake</span>
                </p>
                <span className="rounded-md bg-indigo-soft px-2 py-0.5 text-[12px] font-semibold text-indigo">
                  ≈ $14 USD
                </span>
              </div>
              <p className="mt-1 text-[12px] text-ink-soft">
                12 months access · One payment · Never auto-renews.
              </p>

              <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink">
                {[
                  `Unlimited timed attempts on all ${SITTABLE_PAPERS} mock papers`,
                  "Sit all 21 official past papers & review sets on the 60-min clock",
                  "Scored against the published key with full topic diagnosis",
                  "Personalised study plan built around your weakest topics",
                  "Full attempt history beyond your last 10 papers",
                  "Priority support · 14-day no-questions refund",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermillion" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <ProCta />
              <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-soft">
                Instant online pay (Alipay CNY) or worldwide payment via Visa / Mastercard / local
                transfer on the Billing page.
              </p>
            </div>
          </div>

          <div className="panel flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Institute</p>
                <Pill tone="jade">Per seat</Pill>
              </div>
              <p className="mt-3 font-display text-4xl font-bold text-ink">
                Custom <span className="text-base font-normal text-ink-faint">/ cohort</span>
              </p>
              <p className="mt-1 text-[12px] text-ink-soft">
                For schools, consultancies and university international offices.
              </p>

              <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
                {[
                  "Pro for every seat in the cohort",
                  "Bulk activation codes — students redeem directly on Billing",
                  "One invoice or purchase order — no per-student checkout",
                  "Shared onboarding links for both English and Chinese tracks",
                  "Direct email coordination and priority student support",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-ink text-[13px] font-semibold text-paper transition hover:bg-ink/85"
            >
              Request a quote
            </Link>
          </div>
        </div>

        {/* Payment & guarantee trust bar */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: CreditCard,
              title: "One-time payment — zero auto-renewal",
              body: "Pay ¥99 (~$14 USD) once for the full 12-month admission cycle. If you defer your intake, we extend it free.",
            },
            {
              icon: Globe2,
              title: "Built for international students",
              body: "Instant Alipay checkout inside Billing, plus direct international payment options (card, local transfer, voucher) if you don’t have Alipay.",
            },
            {
              icon: ShieldCheck,
              title: "14-day full refund guarantee",
              body: "If Pro doesn’t help your preparation — even after sitting papers — email support within 14 days for a full refund.",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-xl border border-line bg-card p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-soft text-vermillion">
                <item.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <BangladeshPartnerBanner />

        <div className="mt-12">
          <h2 className="font-display text-xl text-ink">What is actually included</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-card">
            <div className="min-w-[460px]">
              <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-3 border-b border-line bg-paper-deep/60 px-4 py-2.5 text-[10px] tracking-[0.1em] text-ink-faint uppercase">
                <span>Feature</span>
                <span>Free</span>
                <span>Pro</span>
              </div>
              {COMPARISON.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-[1.6fr_1fr_1fr] items-center gap-3 border-b border-line/60 px-4 py-2.5 last:border-0"
                >
                  <span className="text-[12px] text-ink">{row.feature}</span>
                  <span className="text-[11.5px] text-ink-soft">
                    {row.free === true ? (
                      <Check className="h-3.5 w-3.5 text-jade" />
                    ) : row.free === false ? (
                      <Minus className="h-3.5 w-3.5 text-line-strong" />
                    ) : (
                      row.free
                    )}
                  </span>
                  <span className="text-[11.5px] text-ink-soft">
                    {row.pro === true ? (
                      <Check className="h-3.5 w-3.5 text-jade" />
                    ) : row.pro === false ? (
                      <Minus className="h-3.5 w-3.5 text-line-strong" />
                    ) : (
                      row.pro
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-card p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="min-w-0">
              <Eyebrow>For institutes</Eyebrow>
              <h2 className="display-md mt-2">
                Cohort seats for schools, agencies and international offices.
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                Licence Pro for a whole intake: every student redeems a seat code to unlock the full
                paper library, drills, explanations and timed official past papers. Billed once per
                cohort, by invoice or purchase order.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ink px-4 text-[12.5px] font-medium text-paper"
                >
                  Request a quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/partners"
                  className="inline-flex h-10 items-center rounded-lg border border-line-strong bg-paper px-4 text-[12.5px] font-medium text-ink"
                >
                  Partner programme
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                ["Full Pro access", `Unlimited attempts on all ${SITTABLE_PAPERS} mocks and timed official papers.`],
                ["Bulk seat codes", "Individual coupon codes ready for each student to redeem on Billing."],
                ["Invoicing", "One invoice or PO per cohort; no student checkout."],
                ["Both tracks", "Full coverage for English-taught and Chinese-taught applicants."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-xl border border-line bg-paper-deep/50 p-3">
                  <p className="text-[12.5px] font-medium text-ink">{title}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead
            eyebrow="Money questions"
            title="Fair questions, direct answers."
            body="If something here sounds like a trick, it probably is one somewhere else."
          />
          <Faq
            items={[
              {
                q: "Why is the free tier actually usable?",
                a: "Because a student who cannot afford a course is exactly who the CSCA is supposed to help. Free accounts get 5 mock tests to sit in every subject (25 papers, 2 attempts each), free study access to every official past paper, and every drill and explanation. We would rather have your trust than your ¥99 before you have seen the product.",
              },
              {
                q: "Is Pro a subscription?",
                a: "No. It is one payment per admission cycle. If you defer to the next intake, you get the next cycle free — you have enough to think about.",
              },
              {
                q: "Do you guarantee a score?",
                a: "No, and you should not trust anyone who does. We guarantee the papers match the official format and that every explanation is written by a person. What you do with that is yours.",
              },
              {
                q: "Can I get a refund?",
                a: "Yes: 14 days, no questions, even if you have used the papers. Email us and we refund in full.",
              },
              {
                q: "Do you offer agency or school licences?",
                a: "Yes. Consultancies and university international offices can purchase bulk Pro activation codes for a cohort. Email us for a quote — pricing is per seat and drops with volume.",
              },
              {
                q: "How does institute billing work?",
                a: "One invoice or purchase order per cohort, priced per seat and dropping with volume. There is no per-student checkout: we issue a batch of Pro codes for your students to redeem directly on Billing.",
              },
              {
                q: "What do cohort students get with Pro?",
                a: `Full Pro access on their own accounts — unlimited retakes across all ${SITTABLE_PAPERS} mock papers, timed official past papers, full attempt history and an adaptive study plan, while keeping each student's account and privacy settings separate.`,
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
