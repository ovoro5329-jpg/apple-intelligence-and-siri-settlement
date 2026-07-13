export type ClaimTypeId = "standard" | "documented" | "family";

export interface ClaimTier {
  id: ClaimTypeId;
  name: string;
  amount: number;
  amountLabel: string;
  tagline: string;
  requiresProof: boolean;
  features: string[];
  highlighted?: boolean;
}

export const CLAIM_TIERS: ClaimTier[] = [
  {
    id: "standard",
    name: "Standard Claim",
    amount: 1980,
    amountLabel: "$1,980",
    tagline: "The fastest way to file. No documentation required.",
    requiresProof: false,
    features: [
      "No proof of purchase required",
      "Self-attested device ownership",
      "Covers eligible Apple Intelligence & Siri devices",
      "Estimated payout of $1,980",
    ],
  },
  {
    id: "documented",
    name: "Documented Claim",
    amount: 12980,
    amountLabel: "$12,980",
    tagline: "Higher payout for claimants who can verify ownership.",
    requiresProof: true,
    highlighted: true,
    features: [
      "Upload proof of ownership for each device",
      "Verified higher-tier settlement payout",
      "Add as many eligible devices as you own",
      "Estimated payout of $12,980",
    ],
  },
  {
    id: "family",
    name: "File for Family",
    amount: 20980,
    amountLabel: "$20,980",
    tagline: "Consolidate every device in your household into one claim.",
    requiresProof: false,
    features: [
      "Cover every household member's devices",
      "One consolidated household filing",
      "Add unlimited family devices",
      "Estimated payout of $20,980",
    ],
  },
];

export function getTier(id: ClaimTypeId): ClaimTier {
  const tier = CLAIM_TIERS.find((t) => t.id === id);
  if (!tier) throw new Error(`Unknown claim type: ${id}`);
  return tier;
}

export const DEVICE_TYPES = [
  "iPhone",
  "iPad",
  "Mac",
  "Apple Watch",
  "HomePod",
  "Apple TV",
  "Other Apple Device",
] as const;
