import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  Download,
  FolderLock,
  Loader2,
  Lock,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import { Logo } from "@/components/settlement/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAdminClaims,
  type AdminClaim,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Claims Folder — Apple Intelligence & Siri Settlement" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [password, setPassword] = useState("");
  const [claims, setClaims] = useState<AdminClaim[] | null>(null);
  const fetchFn = useServerFn(getAdminClaims);

  const mutation = useMutation({
    mutationFn: fetchFn,
    onSuccess: (data) => setClaims(data.claims),
    onError: () => setClaims(null),
  });

  const open = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ data: { password } });
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Link to="/">
            <Logo showText={false} size={36} />
          </Link>
          <span className="text-sm font-semibold text-muted-foreground">
            Claims folder
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-10 md:py-14">
        {!claims ? (
          <div className="mx-auto max-w-md">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-lift md:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-ai">
                <FolderLock className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="mt-6 text-center text-2xl font-bold text-foreground">
                Protected claims folder
              </h1>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Enter the password to open the folder and view every submitted
                claim.
              </p>

              <form onSubmit={open} className="mt-7 space-y-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="admin-password"
                    className="text-sm font-medium text-foreground"
                  >
                    Password
                  </Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter folder password"
                    className="h-11 rounded-xl bg-background"
                  />
                </div>

                {mutation.isError && (
                  <p className="text-sm font-medium text-destructive">
                    {(mutation.error as Error)?.message || "Incorrect password."}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={mutation.isPending || !password}
                  className="h-12 w-full rounded-full font-semibold"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening…
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" /> Open folder
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <ClaimsFolder
            claims={claims}
            refreshing={mutation.isPending}
            onRefresh={() => mutation.mutate({ data: { password } })}
          />
        )}
      </main>
    </div>
  );
}

function ClaimsFolder({
  claims,
  refreshing,
  onRefresh,
}: {
  claims: AdminClaim[];
  refreshing: boolean;
  onRefresh: () => void;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">
            Claims folder
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {claims.length} {claims.length === 1 ? "claim" : "claims"} saved
            permanently.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={onRefresh}
          disabled={refreshing}
          className="rounded-full font-semibold"
        >
          {refreshing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="mr-2 h-4 w-4" />
          )}
          Refresh
        </Button>
      </div>

      {claims.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-12 text-center text-sm text-muted-foreground">
          No claims have been submitted yet.
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {claims.map((claim) => (
            <ClaimCard key={claim.id} claim={claim} />
          ))}
        </div>
      )}
    </div>
  );
}

function ClaimCard({ claim }: { claim: AdminClaim }) {
  const submitted = new Date(claim.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const address = [
    claim.addressLine1,
    claim.addressLine2,
    [claim.city, claim.state, claim.postalCode].filter(Boolean).join(", "),
    claim.country,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Claim ID number
          </p>
          <p className="mt-1 text-lg font-bold tracking-tight text-foreground">
            {claim.claimNumber}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gradient-ai">
            ${claim.amount.toLocaleString("en-US")}
          </p>
          <p className="text-xs font-medium capitalize text-muted-foreground">
            {claim.claimType} · {claim.status}
          </p>
        </div>
      </div>

      <dl className="mt-5 space-y-3">
        <InfoRow label="Full name" value={claim.fullName} />
        <InfoRow label="Email address" value={claim.email} />
        <InfoRow
          label="Cell phone number"
          value={claim.phone || "Not provided"}
        />
        <InfoRow
          label="Age"
          value={claim.age != null ? String(claim.age) : "Not provided"}
        />
        <InfoRow label="Mailing address" value={address || "Not provided"} />
        <InfoRow label="Submitted" value={submitted} />
      </dl>

      <div className="mt-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Smartphone className="h-4 w-4 text-primary" />
          Registered devices ({claim.devices.length})
        </p>
        <div className="mt-3 space-y-3">
          {claim.devices.map((device, i) => (
            <div
              key={device.id}
              className="rounded-2xl border border-border bg-surface p-4"
            >
              <p className="text-sm font-semibold text-foreground">
                {i + 1}. {device.deviceType}
                {device.deviceModel ? ` — ${device.deviceModel}` : ""}
              </p>
              <dl className="mt-2 space-y-2">
                <InfoRow
                  label="Serial number"
                  value={device.serialNumber || "Not provided"}
                  compact
                />
                <InfoRow
                  label="Purchase year"
                  value={device.purchaseYear || "Not provided"}
                  compact
                />
              </dl>
              {device.proofUrl ? (
                <a
                  href={device.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent/50 px-4 py-2 text-xs font-semibold text-primary hover:bg-accent"
                >
                  <Download className="h-3.5 w-3.5" /> View proof of ownership
                </a>
              ) : (
                <p className="mt-3 text-xs text-muted-foreground">
                  No proof file attached.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  compact,
}: {
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd
        className={
          compact
            ? "text-sm text-foreground"
            : "text-sm font-medium text-foreground"
        }
      >
        {value}
      </dd>
    </div>
  );
}
