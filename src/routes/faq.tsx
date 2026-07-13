import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/settlement/SiteHeader";
import { SiteFooter } from "@/components/settlement/SiteFooter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "What is the Apple Intelligence & Siri Settlement about?",
    a: "A class action alleged that Apple Intelligence and Siri captured and processed voice and personal data without adequate consent. A settlement fund was established to compensate eligible device owners. Apple denies any wrongdoing.",
  },
  {
    q: "How much money can I receive?",
    a: "There are three payment tiers. A Standard Claim pays an estimated $1,980 and requires no proof. A Documented Claim pays an estimated $12,980 and requires proof of ownership for each device. A File for Family (household) claim pays an estimated $20,980.",
  },
  {
    q: "Do I need a receipt or proof of purchase?",
    a: "Only for a Documented Claim. In that case you upload a receipt, invoice, or a screenshot of the device from your Apple account for every device on the claim. Standard and Family claims are self-attested and require no documents.",
  },
  {
    q: "Can I add more than one device to my claim?",
    a: "Yes. You can add as many eligible Apple devices as you own to a single claim. Simply choose 'Add another device' while filing.",
  },
  {
    q: "Who is eligible to file a claim?",
    a: "United States residents who owned or used an Apple device with Apple Intelligence or Siri enabled at any point between September 2024 and December 2025, and who have not previously released these claims.",
  },
  {
    q: "Is there any cost to file a claim?",
    a: "No. Filing a claim is completely free. You never need to pay to participate in the settlement.",
  },
  {
    q: "What is the deadline to file?",
    a: "All claims must be submitted by 11:59 PM PT on August 14, 2026.",
  },
  {
    q: "When will I receive my payment?",
    a: "Payments are distributed after the court grants final approval at the hearing scheduled for October 31, 2026. Approved claimants can expect payment beginning December 1, 2026.",
  },
  {
    q: "How is my information protected?",
    a: "All claim information and uploaded documents are transmitted with bank-grade encryption and stored securely. Your data is used solely to process your settlement claim.",
  },
  {
    q: "What if I provide inaccurate information?",
    a: "All claims are submitted under penalty of perjury. Providing false information may result in denial of your claim and potential legal consequences.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Apple Intelligence & Siri Settlement" },
      {
        name: "description",
        content:
          "Answers to common questions about the Apple Intelligence & Siri Settlement: eligibility, payment amounts, proof requirements, deadlines, and how to file.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="bg-gradient-hero">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Help center
            </p>
            <h1 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
              Frequently asked questions
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Everything you need to know about the settlement and how to file
              your claim.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 rounded-3xl bg-gradient-ai p-1 shadow-lift">
            <div className="rounded-[1.4rem] bg-background/95 px-6 py-12 text-center">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Ready to file?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                Filing takes just a few minutes and costs nothing.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-6 h-13 rounded-full px-8 font-semibold shadow-lift"
              >
                <Link to="/claim">
                  File Your Claim <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
