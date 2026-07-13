import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileUp,
  Loader2,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/settlement/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CLAIM_TIERS,
  DEVICE_TYPES,
  getTier,
  type ClaimTypeId,
} from "@/lib/claim-tiers";
import { submitClaim } from "@/lib/claim.functions";
import { uploadProof } from "@/lib/upload-proof";
import { cn } from "@/lib/utils";

type SearchParams = { tier?: ClaimTypeId };

export const Route = createFileRoute("/claim")({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    const tier = search.tier;
    if (tier === "standard" || tier === "documented" || tier === "family") {
      return { tier };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "File Your Claim — Apple Intelligence & Siri Settlement" },
      {
        name: "description",
        content:
          "Submit your claim for the Apple Intelligence & Siri Settlement. Choose your payment tier, add your devices, and file securely online.",
      },
    ],
  }),
  component: ClaimPage,
});

interface DeviceDraft {
  id: string;
  deviceType: string;
  deviceModel: string;
  serialNumber: string;
  purchaseYear: string;
  proofPath: string;
  proofName: string;
  uploading: boolean;
}

interface Claimant {
  fullName: string;
  email: string;
  age: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
}

const STEPS = ["Claim type", "Your details", "Your devices", "Review"];

function newDevice(): DeviceDraft {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    deviceType: "iPhone",
    deviceModel: "",
    serialNumber: "",
    purchaseYear: "",
    proofPath: "",
    proofName: "",
    uploading: false,
  };
}

function ClaimPage() {
  const { tier: initialTier } = Route.useSearch();
  const navigate = useNavigate();

  const [step, setStep] = useState(initialTier ? 1 : 0);
  const [claimType, setClaimType] = useState<ClaimTypeId | null>(
    initialTier ?? null,
  );
  const [claimant, setClaimant] = useState<Claimant>({
    fullName: "",
    email: "",
    age: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [devices, setDevices] = useState<DeviceDraft[]>([newDevice()]);
  const [result, setResult] = useState<{
    claimNumber: string;
    amount: number;
    deviceCount: number;
  } | null>(null);

  const submitFn = useServerFn(submitClaim);
  const mutation = useMutation({
    mutationFn: submitFn,
    onSuccess: (data) => {
      setResult(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: (err: Error) => {
      toast.error(err.message || "Something went wrong. Please try again.");
    },
  });

  const tierRequiresProof = claimType ? getTier(claimType).requiresProof : false;
  const requiresProof = tierRequiresProof || devices.length > 1;
  const MAX_DEVICES = 6;

  const updateDevice = (id: string, patch: Partial<DeviceDraft>) =>
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    );

  const handleUpload = async (id: string, file: File) => {
    if (file.size > 15 * 1024 * 1024) {
      toast.error("Files must be smaller than 15 MB.");
      return;
    }
    updateDevice(id, { uploading: true });
    try {
      const { path } = await uploadProof(file);
      updateDevice(id, {
        proofPath: path,
        proofName: file.name,
        uploading: false,
      });
      toast.success("Proof uploaded.");
    } catch (e) {
      updateDevice(id, { uploading: false });
      toast.error((e as Error).message || "Upload failed.");
    }
  };

  const validateStep = (): boolean => {
    if (step === 0 && !claimType) {
      toast.error("Please choose a claim type.");
      return false;
    }
    if (step === 1) {
      if (claimant.fullName.trim().length < 2) {
        toast.error("Please enter your full name.");
        return false;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(claimant.email.trim())) {
        toast.error("Please enter a valid email address.");
        return false;
      }
      const age = Number(claimant.age);
      if (!claimant.age.trim() || !Number.isFinite(age) || age < 18 || age > 120) {
        toast.error("Please enter a valid age (18 or older).");
        return false;
      }
    }
    if (step === 2) {
      for (const d of devices) {
        if (d.deviceModel.trim().length < 1) {
          toast.error("Every device needs a model name.");
          return false;
        }
        if (requiresProof && !d.proofPath) {
          toast.error(
            devices.length > 1 && !tierRequiresProof
              ? "Proof of ownership is required for every device when filing for more than one."
              : "Documented claims require proof of ownership for every device.",
          );
          return false;
        }
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    if (!claimType) return;
    mutation.mutate({
      data: {
        claimType,
        fullName: claimant.fullName,
        email: claimant.email,
        age: claimant.age ? Number(claimant.age) : undefined,
        phone: claimant.phone,
        addressLine1: claimant.addressLine1,
        addressLine2: claimant.addressLine2,
        city: claimant.city,
        state: claimant.state,
        postalCode: claimant.postalCode,
        country: "United States",
        devices: devices.map((d) => ({
          deviceType: d.deviceType,
          deviceModel: d.deviceModel,
          serialNumber: d.serialNumber,
          purchaseYear: d.purchaseYear,
          proofPath: d.proofPath,
        })),
      },
    });
  };

  if (result && claimType) {
    return (
      <ClaimSuccess
        result={result}
        claimType={claimType}
        claimant={claimant}
        devices={devices}
        onGoHome={() => navigate({ to: "/" })}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Link to="/">
            <Logo showText={false} size={36} />
          </Link>
          <span className="text-sm font-semibold text-muted-foreground">
            Secure claim filing
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <Stepper step={step} />

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card md:p-9">
          {step === 0 && (
            <StepClaimType selected={claimType} onSelect={setClaimType} />
          )}
          {step === 1 && (
            <StepDetails claimant={claimant} setClaimant={setClaimant} />
          )}
          {step === 2 && (
            <StepDevices
              devices={devices}
              requiresProof={requiresProof}
              maxDevices={MAX_DEVICES}
              onAdd={() =>
                setDevices((p) =>
                  p.length >= MAX_DEVICES ? p : [...p, newDevice()],
                )
              }
              onRemove={(id) =>
                setDevices((p) =>
                  p.length > 1 ? p.filter((d) => d.id !== id) : p,
                )
              }
              onChange={updateDevice}
              onUpload={handleUpload}
            />
          )}
          {step === 3 && claimType && (
            <StepReview
              claimType={claimType}
              claimant={claimant}
              devices={devices}
            />
          )}

          <div className="mt-9 flex items-center justify-between gap-3">
            {step > 0 ? (
              <Button
                variant="ghost"
                onClick={back}
                className="rounded-full font-semibold"
                disabled={mutation.isPending}
              >
                <ArrowLeft className="mr-1 h-4 w-4" /> Back
              </Button>
            ) : (
              <Button
                asChild
                variant="ghost"
                className="rounded-full font-semibold"
              >
                <Link to="/">
                  <ArrowLeft className="mr-1 h-4 w-4" /> Home
                </Link>
              </Button>
            )}

            {step < STEPS.length - 1 ? (
              <Button
                onClick={next}
                className="rounded-full px-7 font-semibold"
              >
                Continue <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={mutation.isPending}
                className="rounded-full px-7 font-semibold shadow-lift"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting…
                  </>
                ) : (
                  <>
                    Submit claim <Check className="ml-1 h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Your information is encrypted and used only to process your settlement
          claim.
        </p>
      </main>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div className="flex items-center justify-between">
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                  done && "border-transparent bg-primary text-primary-foreground",
                  active &&
                    "border-primary bg-background text-primary shadow-soft",
                  !done && !active && "border-border bg-background text-muted-foreground",
                )}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-xs font-medium sm:block",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={cn(
                  "mx-2 h-px flex-1 transition-colors",
                  i < step ? "bg-primary" : "bg-border",
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function StepClaimType({
  selected,
  onSelect,
}: {
  selected: ClaimTypeId | null;
  onSelect: (t: ClaimTypeId) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground">
        Choose your claim type
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Select the payment tier that matches your situation.
      </p>
      <div className="mt-6 space-y-3">
        {CLAIM_TIERS.map((tier) => {
          const active = selected === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => onSelect(tier.id)}
              className={cn(
                "flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all",
                active
                  ? "border-primary bg-accent/40 ring-2 ring-primary/20"
                  : "border-border bg-card hover:border-primary/40",
              )}
            >
              <span
                className={cn(
                  "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border",
                )}
              >
                {active && <Check className="h-3 w-3" />}
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-foreground">
                    {tier.name}
                  </span>
                  <span className="text-xl font-bold text-gradient-ai">
                    {tier.amountLabel}
                  </span>
                  {tier.requiresProof && (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      Proof required
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {tier.tagline}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-xl bg-background"
      />
    </div>
  );
}

function StepDetails({
  claimant,
  setClaimant,
}: {
  claimant: Claimant;
  setClaimant: React.Dispatch<React.SetStateAction<Claimant>>;
}) {
  const set = (k: keyof Claimant) => (v: string) =>
    setClaimant((prev) => ({ ...prev, [k]: v }));
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground">Your details</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        We use this to verify your claim and send your payment.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field
            label="Full legal name"
            value={claimant.fullName}
            onChange={set("fullName")}
            placeholder="Jane A. Appleseed"
            autoComplete="name"
            required
          />
        </div>
        <Field
          label="Email address"
          value={claimant.email}
          onChange={set("email")}
          type="email"
          placeholder="you@email.com"
          autoComplete="email"
          required
        />
        <Field
          label="Phone number"
          value={claimant.phone}
          onChange={set("phone")}
          type="tel"
          placeholder="(555) 010-1980"
          autoComplete="tel"
        />
        <Field
          label="Age"
          value={claimant.age}
          onChange={(v) => set("age")(v.replace(/[^0-9]/g, "").slice(0, 3))}
          type="text"
          placeholder="Your age"
          required
        />
        <div className="sm:col-span-2" />

        <div className="sm:col-span-2">
          <Field
            label="Mailing address"
            value={claimant.addressLine1}
            onChange={set("addressLine1")}
            placeholder="Street address"
            autoComplete="address-line1"
          />
        </div>
        <div className="sm:col-span-2">
          <Field
            label="Apartment, suite, etc. (optional)"
            value={claimant.addressLine2}
            onChange={set("addressLine2")}
            autoComplete="address-line2"
          />
        </div>
        <Field
          label="City"
          value={claimant.city}
          onChange={set("city")}
          autoComplete="address-level2"
        />
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="State"
            value={claimant.state}
            onChange={set("state")}
            autoComplete="address-level1"
          />
          <Field
            label="ZIP code"
            value={claimant.postalCode}
            onChange={set("postalCode")}
            autoComplete="postal-code"
          />
        </div>
      </div>
    </div>
  );
}

function StepDevices({
  devices,
  requiresProof,
  maxDevices,
  onAdd,
  onRemove,
  onChange,
  onUpload,
}: {
  devices: DeviceDraft[];
  requiresProof: boolean;
  maxDevices: number;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onChange: (id: string, patch: Partial<DeviceDraft>) => void;
  onUpload: (id: string, file: File) => void;
}) {
  const atMax = devices.length >= maxDevices;
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground">Your devices</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Add every eligible Apple device you own (up to {maxDevices}). Your
        settlement amount is combined across every device on this claim.
        {requiresProof
          ? " Upload proof of ownership for each device."
          : " No proof of purchase is required for a single-device claim."}
      </p>

      <div className="mt-6 space-y-5">
        {devices.map((device, index) => (
          <DeviceCard
            key={device.id}
            device={device}
            index={index}
            canRemove={devices.length > 1}
            requiresProof={requiresProof}
            onRemove={() => onRemove(device.id)}
            onChange={(patch) => onChange(device.id, patch)}
            onUpload={(file) => onUpload(device.id, file)}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={onAdd}
        disabled={atMax}
        className="mt-5 w-full rounded-xl border-dashed border-primary/40 py-6 font-semibold text-primary hover:bg-accent/40 disabled:opacity-60"
      >
        <Plus className="mr-1.5 h-4 w-4" />{" "}
        {atMax
          ? `Maximum ${maxDevices} devices reached`
          : "Add another device"}
      </Button>
    </div>
  );
}

function DeviceCard({
  device,
  index,
  canRemove,
  requiresProof,
  onRemove,
  onChange,
  onUpload,
}: {
  device: DeviceDraft;
  index: number;
  canRemove: boolean;
  requiresProof: boolean;
  onRemove: () => void;
  onChange: (patch: Partial<DeviceDraft>) => void;
  onUpload: (file: File) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Device {index + 1}</h3>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">
            Device type
          </Label>
          <select
            value={device.deviceType}
            onChange={(e) => onChange({ deviceType: e.target.value })}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
          >
            {DEVICE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Model"
          value={device.deviceModel}
          onChange={(v) => onChange({ deviceModel: v })}
          placeholder="e.g. iPhone 16 Pro"
          required
        />
        <Field
          label="Serial / IMEI (optional)"
          value={device.serialNumber}
          onChange={(v) => onChange({ serialNumber: v })}
          placeholder="Found in Settings › General › About"
        />
        <Field
          label="Year purchased (optional)"
          value={device.purchaseYear}
          onChange={(v) => onChange({ purchaseYear: v })}
          placeholder="2025"
        />
      </div>

      {requiresProof && (
        <div className="mt-4">
          <Label className="text-sm font-medium text-foreground">
            Proof of ownership <span className="text-destructive">*</span>
          </Label>
          <p className="mb-2 mt-0.5 text-xs text-muted-foreground">
            Upload a receipt, invoice, or a screenshot of the device in your
            Apple account (PDF, JPG, or PNG).
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUpload(file);
              e.target.value = "";
            }}
          />
          {device.proofPath ? (
            <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-accent/40 px-4 py-3">
              <span className="flex items-center gap-2 truncate text-sm font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate">{device.proofName}</span>
              </span>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="shrink-0 text-xs font-semibold text-primary hover:underline"
              >
                Replace
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={device.uploading}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-background py-5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {device.uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <UploadCloud className="h-4 w-4" /> Upload proof of ownership
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function StepReview({
  claimType,
  claimant,
  devices,
}: {
  claimType: ClaimTypeId;
  claimant: Claimant;
  devices: DeviceDraft[];
}) {
  const tier = getTier(claimType);
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground">Review your claim</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Please confirm everything is correct before submitting.
      </p>

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-primary/30 bg-gradient-ai-soft p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Selected claim
              </p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {tier.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {tier.amountLabel} × {devices.length}{" "}
                {devices.length === 1 ? "device" : "devices"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Total
              </p>
              <p className="text-2xl font-bold text-gradient-ai">
                ${(tier.amount * devices.length).toLocaleString("en-US")}
              </p>
            </div>
          </div>
        </div>

        <SummaryRow label="Name" value={claimant.fullName} />
        <SummaryRow label="Email" value={claimant.email} />
        {claimant.age && <SummaryRow label="Age" value={claimant.age} />}
        {claimant.phone && <SummaryRow label="Phone" value={claimant.phone} />}
        {claimant.addressLine1 && (
          <SummaryRow
            label="Address"
            value={[
              claimant.addressLine1,
              claimant.addressLine2,
              [claimant.city, claimant.state, claimant.postalCode]
                .filter(Boolean)
                .join(", "),
            ]
              .filter(Boolean)
              .join(" · ")}
          />
        )}

        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-sm font-semibold text-foreground">
            Devices ({devices.length})
          </p>
          <ul className="mt-3 space-y-2">
            {devices.map((d, i) => {
              const showProof =
                tier.requiresProof || devices.length > 1;
              return (
                <li
                  key={d.id}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-foreground">
                    {i + 1}. {d.deviceType}
                    {d.deviceModel ? ` — ${d.deviceModel}` : ""}
                  </span>
                  {showProof && d.proofPath && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                      <FileUp className="h-3.5 w-3.5" /> Proof attached
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>


        <p className="rounded-xl bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground">
          By submitting, I declare under penalty of perjury that the information
          provided is true and accurate, and that I owned the devices listed
          during the settlement class period.
        </p>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

const SETTLEMENT_EMAIL = "applesettlementclaim@icloud.com";

function ClaimSuccess({
  result,
  claimType,
  claimant,
  devices,
  onGoHome,
}: {
  result: { claimNumber: string; amount: number; deviceCount: number };
  claimType: ClaimTypeId;
  claimant: Claimant;
  devices: DeviceDraft[];
  onGoHome: () => void;
}) {
  const tier = getTier(claimType);
  const amountLabel = useMemo(
    () => `$${result.amount.toLocaleString("en-US")}`,
    [result.amount],
  );

  const mailtoHref = useMemo(() => {
    const lines: string[] = [
      "APPLE INTELLIGENCE & SIRI SETTLEMENT — CLAIM REGISTRATION",
      "",
      `Claim ID Number: ${result.claimNumber}`,
      `Claim Type: ${tier.name}`,
      `Settlement Amount: ${amountLabel}`,
      "",
      "CLAIMANT INFORMATION",
      `Full Name: ${claimant.fullName}`,
      `Email: ${claimant.email}`,
      `Age: ${claimant.age || "—"}`,
      `Cell Phone: ${claimant.phone || "—"}`,
      `Address: ${[
        claimant.addressLine1,
        claimant.addressLine2,
        [claimant.city, claimant.state, claimant.postalCode]
          .filter(Boolean)
          .join(", "),
      ]
        .filter(Boolean)
        .join(" · ") || "—"}`,
      "",
      `DEVICE INFORMATION (${devices.length})`,
      ...devices.map(
        (d, i) =>
          `${i + 1}. ${d.deviceType}${d.deviceModel ? ` — ${d.deviceModel}` : ""}` +
          `${d.serialNumber ? ` | Serial: ${d.serialNumber}` : ""}` +
          `${d.purchaseYear ? ` | Purchased: ${d.purchaseYear}` : ""}` +
          `${d.proofName ? ` | Proof: ${d.proofName}` : ""}`,
      ),
    ];
    const subject = `Claim Registration — ${result.claimNumber}`;
    return `mailto:${SETTLEMENT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [result.claimNumber, tier.name, amountLabel, claimant, devices]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-hero px-5 py-14">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-lift md:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-ai">
          <Check className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-foreground md:text-3xl">
          Your claim has been submitted
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Thank you. Your claim for{" "}
          <span className="font-semibold text-foreground">{amountLabel}</span>{" "}
          covering {result.deviceCount}{" "}
          {result.deviceCount === 1 ? "device" : "devices"} has been received and
          is now being processed.
        </p>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Your claim number
          </p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground">
              {result.claimNumber}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(result.claimNumber);
                toast.success("Claim number copied.");
              }}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Copy claim number"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Save this number for your records. A confirmation has been noted for{" "}
          your claim. Payments are distributed after the final approval hearing.
        </p>

        <a href={mailtoHref} className="mt-7 block">
          <Button className="h-12 w-full rounded-full font-semibold shadow-lift">
            <Mail className="mr-2 h-4 w-4" /> Mail claim registration to settlement
          </Button>
        </a>
        <p className="mt-2 text-xs text-muted-foreground">
          Opens your email app with your full registration pre-filled, addressed
          to {SETTLEMENT_EMAIL}. Tap send to submit it.
        </p>

        <Button
          variant="outline"
          onClick={onGoHome}
          className="mt-4 h-12 w-full rounded-full font-semibold"
        >
          Back to settlement home
        </Button>
      </div>
    </div>
  );
}
