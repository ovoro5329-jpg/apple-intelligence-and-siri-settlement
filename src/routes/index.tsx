import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  FileText,
  Lock,
  Mail,
  Phone,
  ScrollText,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/settlement/SiteHeader";
import { FolderAppIcon } from "@/components/settlement/FolderAppIcon";
import { SiteFooter } from "@/components/settlement/SiteFooter";
import { Button } from "@/components/ui/button";
import { CLAIM_TIERS } from "@/lib/claim-tiers";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apple Intelligence & Siri Settlement — File Your Claim" },
      {
        name: "description",
        content:
          "If you owned an eligible Apple device with Apple Intelligence or Siri, you may be entitled to a cash payment. File your claim online in minutes — payments up to $20,980.",
      },
      { property: "og:title", content: "Apple Intelligence & Siri Settlement — File Your Claim" },
      {
        property: "og:description",
        content:
          "If you owned an eligible Apple device with Apple Intelligence or Siri, you may be entitled to a cash payment. File your claim online in minutes — payments up to $20,980.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <NoticeBar />
        <Overview />
        <Eligibility />
        <Payments />
        <ReadyCta />
        <ImportantDates />
        <FaqPreview />
        <NeedHelp />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Court-authorized legal notice
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] text-foreground md:text-6xl">
            The Apple Intelligence
            <br />
            &amp; Siri{" "}
            <span className="text-gradient-ai">Settlement</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A class action settlement has been reached over how Apple
            Intelligence and Siri collected and processed user data. If you
            owned an eligible device, you may be entitled to a cash payment of up
            to <span className="font-semibold text-foreground">$20,980</span>.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-13 w-full rounded-full px-8 text-base font-semibold shadow-lift sm:w-auto"
            >
              <Link to="/claim">
                File Your Claim
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 w-full rounded-full border-border bg-background/70 px-8 text-base font-semibold backdrop-blur sm:w-auto"
            >
              <Link to="/" hash="eligibility">
                See if you qualify
              </Link>
            </Button>
          </div>

          <p className="mt-5 text-sm font-medium text-muted-foreground">
            <CalendarClock className="mr-1.5 inline h-4 w-4 -translate-y-px" />
            Claim filing deadline: <span className="text-foreground">August 14, 2026</span>
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          <FolderAppIcon />
        </div>


        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "$250M", label: "Total settlement fund" },
            { value: "$20,980", label: "Maximum household payment" },
            { value: "3 min", label: "Average time to file" },
            { value: "No cost", label: "To submit a claim" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card/70 p-5 text-center shadow-soft backdrop-blur"
            >
              <div className="text-2xl font-bold text-foreground md:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeBar() {
  return (
    <div className="border-y border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-4 text-sm font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-primary" /> Bank-grade encryption
        </span>
        <span className="inline-flex items-center gap-2">
          <Lock className="h-4 w-4 text-primary" /> Your data stays private
        </span>
        <span className="inline-flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 text-primary" /> Court-approved administrator
        </span>
      </div>
    </div>
  );
}

function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              About the settlement
            </p>
            <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
              Why this settlement exists
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                A class action lawsuit alleged that Apple Intelligence and Siri
                unintentionally captured, stored, and processed voice recordings
                and personal data without adequate consent from device owners.
              </p>
              <p>
                While Apple denies any wrongdoing, a settlement fund has been
                established to compensate eligible device owners. You do not need
                to prove any harm occurred — simply that you owned an eligible
                device during the covered period.
              </p>
              <p>
                Submitting a claim is free and takes only a few minutes. You can
                add every eligible device you own to maximize your payment.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ScrollText,
                title: "The claim period",
                body: "Devices used between Sept 2024 and Dec 2025 are covered.",
              },
              {
                icon: FileText,
                title: "Simple process",
                body: "Choose a payment tier, add your devices, and submit.",
              },
              {
                icon: Users,
                title: "Household coverage",
                body: "Consolidate every family member's devices into one claim.",
              },
              {
                icon: ShieldCheck,
                title: "No purchase proof needed",
                body: "Standard claims require only self-attested ownership.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-ai-soft">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Eligibility() {
  const items = [
    "You owned or used an Apple device with Apple Intelligence or Siri enabled.",
    "The device was active at any point between September 2024 and December 2025.",
    "You are a resident of the United States (or its territories).",
    "You had not previously released these claims against Apple.",
  ];
  return (
    <section id="eligibility" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Eligibility
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Do you qualify?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Most Apple device owners in the United States are eligible. Review
            the criteria below.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-3.5 w-3.5" />
              </span>
              <p className="text-[0.95rem] leading-relaxed text-foreground">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" className="h-12 rounded-full px-8 font-semibold">
            <Link to="/claim">
              File Your Claim <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Payments() {
  return (
    <section id="payments" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Payment options
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Choose the claim that fits you
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Select a payment tier when you file. You can add as many eligible
            devices as you own to your claim.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {CLAIM_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col rounded-3xl border bg-card p-7 shadow-card ${
                tier.highlighted
                  ? "border-primary/40 ring-2 ring-primary/20"
                  : "border-border"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-ai px-4 py-1 text-xs font-semibold text-primary-foreground shadow-soft">
                  Most claimed
                </span>
              )}
              <h3 className="text-lg font-semibold text-foreground">
                {tier.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground">
                  {tier.amountLabel}
                </span>
                <span className="text-sm text-muted-foreground">est. payout</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tier.tagline}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`mt-7 h-12 rounded-full font-semibold ${
                  tier.highlighted ? "" : "bg-foreground hover:bg-foreground/90"
                }`}
              >
                <Link to="/claim" search={{ tier: tier.id }}>
                  Select {tier.name}
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReadyCta() {
  return (
    <section className="px-5 pb-4">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-ai p-1 shadow-lift">
        <div className="rounded-[1.8rem] bg-background/95 px-6 py-16 text-center backdrop-blur md:px-12 md:py-20">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Are you ready?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            Filing takes just a few minutes. Choose your payment tier, add your
            devices, and submit your claim before the deadline.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-14 rounded-full px-10 text-base font-semibold shadow-lift"
          >
            <Link to="/claim">
              Start Your Claim <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ImportantDates() {
  const dates = [
    {
      date: "January 5, 2026",
      title: "Claims period opens",
      body: "Eligible claimants may begin submitting their claims online.",
    },
    {
      date: "August 14, 2026",
      title: "Claim filing deadline",
      body: "All claims must be submitted by 11:59 PM PT on this date.",
    },
    {
      date: "October 31, 2026",
      title: "Final approval hearing",
      body: "The court will review and grant final approval of the settlement.",
    },
    {
      date: "December 1, 2026",
      title: "Payments distributed",
      body: "Approved claimants receive their settlement payments.",
    },
  ];
  return (
    <section id="dates" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Timeline
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Important dates
          </h2>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          {dates.map((d, i) => (
            <div key={d.title} className="relative flex gap-6 pb-10 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-ai ring-4 ring-surface" />
                {i < dates.length - 1 && (
                  <span className="w-px flex-1 bg-border" />
                )}
              </div>
              <div className="-mt-1 pb-2">
                <span className="text-sm font-semibold text-primary">
                  {d.date}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  {d.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {d.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqPreview() {
  const faqs = [
    {
      q: "How much can I receive?",
      a: "Standard claims pay an estimated $1,980, Documented claims $12,980, and household (File for Family) claims $20,980.",
    },
    {
      q: "Do I need a receipt or proof of purchase?",
      a: "Only Documented Claims require proof of ownership for each device. Standard and Family claims are self-attested.",
    },
    {
      q: "Can I add more than one device?",
      a: "Yes. You can add as many eligible devices as you own to a single claim.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Questions
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Frequently asked
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Everything you need to know before you file.
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-6 rounded-full border-border font-semibold"
          >
            <Link to="/faq">
              View all FAQs <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <h3 className="font-semibold text-foreground">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NeedHelp() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
        <div className="mx-auto max-w-xl">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-10">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-foreground" />
              <h2 className="text-2xl font-bold text-foreground">Need Help?</h2>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Settlement Administrator
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  Siri Settlement Administrator
                </p>
                <p className="text-base text-muted-foreground">
                  P.O. Box 1234, San Francisco, CA 94102
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <Phone className="h-4 w-4" /> Call
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  <a href="tel:+19856023749" className="hover:text-foreground">
                    1-985-602-3749
                  </a>{" "}
                  (toll-free)
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <Mail className="h-4 w-4" /> Email
                </h3>
                <p className="mt-1 text-base text-muted-foreground">
                  <a
                    href="mailto:applesettlementclaim@icloud.com"
                    className="hover:text-foreground"
                  >
                    applesettlementclaim@icloud.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
