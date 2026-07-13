import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Official claims portal for the Apple Intelligence &amp; Siri
              privacy class action settlement. If you owned an eligible device,
              you may be entitled to a cash payment.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Settlement</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/" hash="overview" className="hover:text-foreground">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/" hash="eligibility" className="hover:text-foreground">
                  Who is eligible
                </Link>
              </li>
              <li>
                <Link to="/" hash="payments" className="hover:text-foreground">
                  Payment options
                </Link>
              </li>
              <li>
                <Link to="/" hash="dates" className="hover:text-foreground">
                  Important dates
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Claimants</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/claim" className="hover:text-foreground">
                  File your claim
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-foreground">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <a href="mailto:claims@ai-siri-settlement.com" className="hover:text-foreground">
                  Contact the administrator
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Apple Intelligence &amp; Siri Settlement Administrator. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            Case No. 5:26-cv-01980 · Filing a false claim is subject to penalty
            of perjury. Claim amounts are estimates and may be adjusted pro-rata
            based on the total number of valid claims received.
          </p>
        </div>
      </div>
    </footer>
  );
}
