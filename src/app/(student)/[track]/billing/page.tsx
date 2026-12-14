import Link from "next/link";
import { ArrowRight, BookOpen, Check, Crown, KeyRound, Play, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { AppBody, PageHeader } from "@/components/app/page-header";
import {
  EpayCheckout,
  OrderStatusBanner,
  type StudentOrderItem,
} from "@/components/app/epay-checkout";
import { ProRequestForm } from "@/components/app/pro-request-form";
import { RedeemForm } from "@/components/app/redeem-form";
import { formatDate } from "@/lib/utils";
import {
  FREE_ATTEMPTS_PER_ORIGINAL,
  FREE_ATTEMPTS_PER_SET,
  FREE_SETS_PER_SUBJECT,
} from "@/lib/entitlements";
import { PAPER_STATS, SITTABLE_PAPERS } from "@/lib/paper-stats";
import { getProPlanConfig, getPublicPaymentMethods } from "@/lib/payments/epay";
import { trackLink, trackMetaTitle } from "@/lib/tracks";
import { getSectionTrack } from "@/lib/section";

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  return trackMetaTitle(track, "Billing & plan", "订阅与方案");
}

const PLAN_LABEL: Record<string, { en: string; zh: string }> = {
  FREE: { en: "Free", zh: "免费版" },
  PRO: { en: "Pro", zh: "专业版" },
  LIFETIME: { en: "Lifetime", zh: "终身版" },
};

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const session = await requireUser();
  const { order: orderQuery } = await searchParams;
  const orderTradeNo = typeof orderQuery === "string" ? orderQuery.trim() : "";

  const [access, profile, proPlan, paymentMethods, recentOrderRows, highlightedOrderRow] =
    await Promise.all([
      getAccess(session.id),
      prisma.user.findUnique({
        where: { id: session.id },
        select: { name: true, email: true, whatsapp: true, country: true },
      }),
      getProPlanConfig(),
      getPublicPaymentMethods(),
    prisma.order.findMany({
      where: { userId: session.id },
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        tradeNo: true,
        plan: true,
        status: true,
        totalAmountCents: true,
        paymentMethodName: true,
        payUrl: true,
        paidAt: true,
        createdAt: true,
      },
    }),
    orderTradeNo
      ? prisma.order.findFirst({
          where: { tradeNo: orderTradeNo, userId: session.id },
          select: {
            tradeNo: true,
            plan: true,
            status: true,
            totalAmountCents: true,
            paymentMethodName: true,
            payUrl: true,
            paidAt: true,
            createdAt: true,
          },
        })
      : Promise.resolve(null),
  ]);

  const track = await getSectionTrack(session.teachingTrack);
  const zh = track === "CN";
  const planName = (PLAN_LABEL[access.plan] ?? PLAN_LABEL.FREE)[zh ? "zh" : "en"];

  const recentOrders: StudentOrderItem[] = recentOrderRows.map((o) => ({
    tradeNo: o.tradeNo,
    plan: o.plan,
    status: o.status,
    totalAmountCents: o.totalAmountCents,
    paymentMethodName: o.paymentMethodName,
    payUrl: o.payUrl,
    paidAt: o.paidAt ? o.paidAt.toISOString() : null,
    createdAt: o.createdAt.toISOString(),
  }));

  const highlightedOrder: StudentOrderItem | null = highlightedOrderRow
    ? {
        tradeNo: highlightedOrderRow.tradeNo,
        plan: highlightedOrderRow.plan,
        status: highlightedOrderRow.status,
        totalAmountCents: highlightedOrderRow.totalAmountCents,
        paymentMethodName: highlightedOrderRow.paymentMethodName,
        payUrl: highlightedOrderRow.payUrl,
        paidAt: highlightedOrderRow.paidAt ? highlightedOrderRow.paidAt.toISOString() : null,
        createdAt: highlightedOrderRow.createdAt.toISOString(),
      }
    : null;

  return (
    <>
      <PageHeader
        eyebrow={zh ? "订阅" : "Billing"}
        title={
          access.isPro
            ? zh
              ? "专业版已开通。"
              : "Your Pro access is active."
            : zh
              ? "开通专业版。"
              : "Upgrade to Pro."
        }
        body={
          access.isPro
            ? zh
              ? "所有模拟卷与官方真题不限次数，并包含自适应学习计划。"
              : "Unlimited attempts on every mock and official paper, plus the adaptive study plan."
            : zh
              ? "支持在线支付即时开通，也可以在下方输入兑换码激活专业版。"
              : "Pay online for instant activation, or redeem a Pro code below."
        }
      />

      <AppBody className="max-w-[980px]">
        {highlightedOrder ? (
          <OrderStatusBanner initialOrder={highlightedOrder} track={track} />
        ) : null}

        {/* Primary conversion zone: Online Checkout FIRST above the fold for Free users */}
        {!access.isPro ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="min-w-0 space-y-6">
              <EpayCheckout
                track={track}
                currentPlan={access.plan}
                proPlan={proPlan}
                methods={paymentMethods}
                recentOrders={recentOrders}
              />

              {/* International / Non-Alipay payment option prominently reachable */}
              <div
                id="international-pay"
                className="scroll-mt-24 rounded-2xl border border-indigo/25 bg-card p-6 shadow-xs"
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] text-indigo uppercase">
                  {zh
                    ? "海外支付 / 无需支付宝"
                    : "Paying outside China? No Alipay needed"}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                  {zh
                    ? "通过国际银行卡、本地转账或人工协助开通"
                    : "Pay via Visa / Mastercard, local bank, bKash, or WhatsApp invoice"}
                </h2>
                <p className="mt-1.5 mb-4 text-[12.5px] leading-relaxed text-ink-soft">
                  {zh
                    ? "如果你不在中国大陆或没有支付宝，提交下方信息，我们会在工作日快速通过 WhatsApp 或邮箱发送国际付款方式与即时激活码（¥99 ≈ $14 USD）。"
                    : "Most CSCA candidates apply from outside China. Tell us your preferred payment method below and our team sends a direct payment link or Pro activation code via WhatsApp / email (¥99 ≈ $14 USD one-time)."}
                </p>
                <ProRequestForm
                  name={profile?.name ?? ""}
                  email={profile?.email ?? session.email}
                  whatsapp={profile?.whatsapp ?? ""}
                  country={profile?.country ?? ""}
                  zh={zh}
                />
              </div>
            </div>

            <div className="min-w-0 space-y-5">
              {/* Current plan & what Pro unlocks */}
              <div className="panel min-w-0 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                    {zh ? "当前方案" : "Current plan"}
                  </p>
                  <KeyRound className="h-4 w-4 text-ink-faint" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-ink">{planName}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
                  {zh
                    ? `每套原创模拟卷 ${FREE_ATTEMPTS_PER_ORIGINAL} 次，每科练习卷 01–${FREE_SETS_PER_SUBJECT} 各 ${FREE_ATTEMPTS_PER_SET} 次，官方真题免费学习。`
                    : `${FREE_ATTEMPTS_PER_ORIGINAL} attempts on each original mock, ${FREE_ATTEMPTS_PER_SET} attempts on sets 01–${FREE_SETS_PER_SUBJECT} per subject, and every official paper free to study.`}
                </p>

                <p className="mt-5 text-[11px] font-semibold tracking-[0.12em] text-vermillion uppercase">
                  {zh ? "升级专业版立即解锁" : "What Pro unlocks instantly"}
                </p>
                <ul className="mt-2.5 space-y-2 text-[12.5px] text-ink-soft">
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermillion" />
                    <span className="text-ink">
                      {zh
                        ? `全库 ${SITTABLE_PAPERS} 套模拟卷不限次计时作答`
                        : `Unlimited timed attempts on all ${SITTABLE_PAPERS} mock papers`}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermillion" />
                    <span className="text-ink">
                      {zh
                        ? `全部 ${PAPER_STATS.official + PAPER_STATS.review} 套官方真题在 60 分钟真实倒计时下作答评分`
                        : `Sit all ${PAPER_STATS.official + PAPER_STATS.review} official past papers on the 60-min clock`}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermillion" />
                    <span className="text-ink">
                      {zh ? "按薄弱知识点自动生成的自适应学习计划" : "Weak-topic adaptive study plan & full attempt history"}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade" />
                    <span>
                      {zh ? "一次付费有效 12 个月 · 14 天无理由全额退款" : "One-time payment (12 months) · 14-day full refund"}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Compact voucher / activation code card */}
              <div
                id="redeem"
                className="min-w-0 scroll-mt-24 rounded-2xl border border-line bg-paper-deep/50 p-5"
              >
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-gold" />
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                    {zh ? "已有兑换码或合作机构码？" : "Have a Pro voucher or partner code?"}
                  </p>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">
                  {zh
                    ? "输入兑换码即可立即激活专业版，无需支付。"
                    : "Redeem a school, scholarship, or partner activation code for instant Pro access."}
                </p>
                <div className="mt-4">
                  <RedeemForm track={track} />
                </div>
              </div>

              <div className="rounded-xl border border-line bg-card p-5">
                <p className="text-[12.5px] font-semibold text-ink">
                  {zh ? "永远保持免费的内容" : "What stays free, always"}
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">
                  {zh
                    ? `免费版不是试用版。你可以长期享有全部 ${PAPER_STATS.questions.toLocaleString()} 道题库、专题练习与官方真题学习模式——永不过期。`
                    : `The free tier never expires. You keep all ${PAPER_STATS.questions.toLocaleString()} topic drill questions, 54 lessons, 25 full mocks, and the full official past-paper archive in Study mode.`}
                </p>
                <Link
                  href="/pricing"
                  className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-medium text-vermillion hover:underline"
                >
                  {zh ? "查看完整权益对比" : "Full Free vs Pro comparison"} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Active Pro Plan */}
              <div className="panel min-w-0 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                    {zh ? "当前方案" : "Current plan"}
                  </p>
                  <Sparkles className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-3 font-display text-4xl font-bold text-ink">{planName}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">
                  {access.plan === "LIFETIME"
                    ? zh
                      ? "全部功能、全部试卷，永不过期。"
                      : "Every feature, on every paper, with no expiry."
                    : zh
                      ? `生效中${access.proExpiresAt ? `，有效期至 ${formatDate(access.proExpiresAt)}` : ""}${access.proDaysLeft != null ? ` · 剩余 ${access.proDaysLeft} 天` : ""}。`
                      : `Active${access.proExpiresAt ? ` until ${formatDate(access.proExpiresAt)}` : ""}${access.proDaysLeft != null ? ` · ${access.proDaysLeft} days left` : ""}.`}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link
                    href={trackLink("/app/mocks", track)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-vermillion px-4 text-[12.5px] font-medium text-paper transition hover:bg-vermillion-deep"
                  >
                    <Play className="h-3.5 w-3.5" /> {zh ? "做一套模拟卷" : "Sit a mock"}
                  </Link>
                  <Link
                    href={trackLink("/app/official", track)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-card px-4 text-[12.5px] font-medium text-ink transition hover:border-ink/30"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> {zh ? "官方真题" : "Official papers"}
                  </Link>
                </div>
              </div>

              <div id="redeem" className="panel min-w-0 p-6">
                <p className="text-[11px] font-medium tracking-[0.14em] text-ink-faint uppercase">
                  {zh ? "兑换更多兑换码" : "Redeem another code"}
                </p>
                <p className="mt-2 font-display text-xl text-ink">
                  {zh ? "续期或升级" : "Extend or upgrade"}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                  {zh
                    ? "还有新的兑换码？在此输入。按月生效的兑换码会自动顺延当前有效期。"
                    : "Have another code? Redeem it here. Time-based codes extend your current access."}
                </p>
                <div className="mt-5">
                  <RedeemForm track={track} />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <EpayCheckout
                track={track}
                currentPlan={access.plan}
                proPlan={proPlan}
                methods={paymentMethods}
                recentOrders={recentOrders}
              />
            </div>
          </>
        )}
      </AppBody>
    </>
  );
}
