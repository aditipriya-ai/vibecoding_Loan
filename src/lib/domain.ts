// Mortgage domain taxonomy: loan types, purposes, products, occupancy.
// Products are the single source of truth — purpose and occupancy eligibility
// for a given loan type are DERIVED from the product list, so the three stay
// consistent instead of drifting apart as separate hardcoded lists.

export type LoanTypeId = "conventional" | "fha" | "va" | "usda" | "jumbo" | "nonqm" | "heloc";
export type PurposeId =
  | "purchase"
  | "rate-term-refi"
  | "cash-out-refi"
  | "streamline-refi"
  | "renovation"
  | "construction"
  | "second-lien";
export type OccupancyId = "primary" | "second-home" | "investment";

export interface LoanType {
  id: LoanTypeId;
  name: string;
  category: "Agency" | "Non-Agency";
  investor: string;
}

export interface Purpose {
  id: PurposeId;
  name: string;
}

export interface Occupancy {
  id: OccupancyId;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  loanTypeId: LoanTypeId;
  purposeIds: PurposeId[];
  // Narrows occupancy further than the loan type default (e.g. DSCR = investment-only).
  occupancyOverride?: OccupancyId[];
}

export const LOAN_TYPES: LoanType[] = [
  { id: "conventional", name: "Conventional (Conforming)", category: "Agency", investor: "Fannie Mae / Freddie Mac" },
  { id: "fha", name: "FHA", category: "Agency", investor: "Ginnie Mae" },
  { id: "va", name: "VA", category: "Agency", investor: "Ginnie Mae" },
  { id: "usda", name: "USDA", category: "Agency", investor: "Ginnie Mae" },
  { id: "jumbo", name: "Jumbo", category: "Non-Agency", investor: "Private / Portfolio" },
  { id: "nonqm", name: "Non-QM", category: "Non-Agency", investor: "Private-Label / Portfolio" },
  { id: "heloc", name: "Home Equity / Second Lien", category: "Non-Agency", investor: "Bank / Credit Union Portfolio" },
];

export const PURPOSES: Purpose[] = [
  { id: "purchase", name: "Purchase" },
  { id: "rate-term-refi", name: "Rate-and-Term Refinance" },
  { id: "cash-out-refi", name: "Cash-Out Refinance" },
  { id: "streamline-refi", name: "Streamline Refinance" },
  { id: "renovation", name: "Renovation" },
  { id: "construction", name: "Construction-to-Permanent" },
  { id: "second-lien", name: "Home Equity / Second Lien" },
];

export const OCCUPANCIES: Occupancy[] = [
  { id: "primary", name: "Primary Residence" },
  { id: "second-home", name: "Second Home" },
  { id: "investment", name: "Investment Property" },
];

// Occupancy types a loan TYPE is allowed to use at all.
// FHA/VA/USDA (government-backed agency loans) are primary-residence only.
export const OCCUPANCY_BY_LOAN_TYPE: Record<LoanTypeId, OccupancyId[]> = {
  conventional: ["primary", "second-home", "investment"],
  fha: ["primary"],
  va: ["primary"],
  usda: ["primary"],
  jumbo: ["primary", "second-home", "investment"],
  nonqm: ["primary", "second-home", "investment"],
  heloc: ["primary", "second-home", "investment"],
};

export const PRODUCTS: Product[] = [
  // Conventional
  { id: "conv-30fixed", name: "30-Year Fixed", loanTypeId: "conventional", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "conv-20fixed", name: "20-Year Fixed", loanTypeId: "conventional", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "conv-15fixed", name: "15-Year Fixed", loanTypeId: "conventional", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "conv-5-1-arm", name: "5/1 ARM", loanTypeId: "conventional", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "conv-7-1-arm", name: "7/1 ARM", loanTypeId: "conventional", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "conv-homeready", name: "HomeReady", loanTypeId: "conventional", purposeIds: ["purchase"] },
  { id: "conv-homepossible", name: "Home Possible", loanTypeId: "conventional", purposeIds: ["purchase"] },
  { id: "conv-homestyle", name: "HomeStyle Renovation", loanTypeId: "conventional", purposeIds: ["purchase", "renovation"] },
  { id: "conv-97", name: "Conventional 97", loanTypeId: "conventional", purposeIds: ["purchase"] },
  { id: "conv-construction", name: "Construction-to-Permanent", loanTypeId: "conventional", purposeIds: ["construction"] },

  // FHA
  { id: "fha-30fixed", name: "FHA 30-Year Fixed (203b)", loanTypeId: "fha", purposeIds: ["purchase", "rate-term-refi"] },
  { id: "fha-15fixed", name: "FHA 15-Year Fixed", loanTypeId: "fha", purposeIds: ["purchase", "rate-term-refi"] },
  { id: "fha-203k-standard", name: "FHA 203(k) Standard", loanTypeId: "fha", purposeIds: ["renovation"] },
  { id: "fha-203k-limited", name: "FHA 203(k) Limited", loanTypeId: "fha", purposeIds: ["renovation"] },
  { id: "fha-streamline", name: "FHA Streamline Refinance", loanTypeId: "fha", purposeIds: ["streamline-refi"] },
  { id: "fha-cashout", name: "FHA Cash-Out Refinance", loanTypeId: "fha", purposeIds: ["cash-out-refi"] },

  // VA
  { id: "va-30fixed", name: "VA 30-Year Fixed", loanTypeId: "va", purposeIds: ["purchase"] },
  { id: "va-15fixed", name: "VA 15-Year Fixed", loanTypeId: "va", purposeIds: ["purchase"] },
  { id: "va-irrrl", name: "VA IRRRL (Streamline Refinance)", loanTypeId: "va", purposeIds: ["streamline-refi"] },
  { id: "va-cashout", name: "VA Cash-Out Refinance", loanTypeId: "va", purposeIds: ["cash-out-refi"] },

  // USDA
  { id: "usda-30fixed", name: "USDA 30-Year Fixed", loanTypeId: "usda", purposeIds: ["purchase"] },
  { id: "usda-streamline", name: "USDA Streamline Refinance", loanTypeId: "usda", purposeIds: ["streamline-refi"] },

  // Jumbo
  { id: "jumbo-30fixed", name: "Jumbo 30-Year Fixed", loanTypeId: "jumbo", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "jumbo-15fixed", name: "Jumbo 15-Year Fixed", loanTypeId: "jumbo", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "jumbo-7-1-arm", name: "Jumbo 7/1 ARM", loanTypeId: "jumbo", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  { id: "jumbo-io", name: "Jumbo Interest-Only", loanTypeId: "jumbo", purposeIds: ["purchase", "rate-term-refi"] },

  // Non-QM
  { id: "nonqm-bankstatement", name: "Bank Statement Loan", loanTypeId: "nonqm", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },
  {
    id: "nonqm-dscr",
    name: "DSCR (Investor Cash Flow)",
    loanTypeId: "nonqm",
    purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"],
    occupancyOverride: ["investment"],
  },
  { id: "nonqm-assetdepletion", name: "Asset-Depletion", loanTypeId: "nonqm", purposeIds: ["purchase", "rate-term-refi"] },
  {
    id: "nonqm-foreignnational",
    name: "Foreign National",
    loanTypeId: "nonqm",
    purposeIds: ["purchase"],
    occupancyOverride: ["second-home", "investment"],
  },
  { id: "nonqm-io", name: "Interest-Only Non-QM", loanTypeId: "nonqm", purposeIds: ["purchase", "rate-term-refi", "cash-out-refi"] },

  // Home Equity / Second Lien — bank/credit-union portfolio products, subordinate to a first-lien mortgage.
  { id: "heloc-heloc", name: "HELOC (Home Equity Line of Credit)", loanTypeId: "heloc", purposeIds: ["second-lien"] },
  { id: "heloc-heloan", name: "HELOAN (Closed-End Second / Home Equity Loan)", loanTypeId: "heloc", purposeIds: ["second-lien"] },
  {
    id: "heloc-piggyback",
    name: "Piggyback / Combo Second (e.g. 80-10-10)",
    loanTypeId: "heloc",
    purposeIds: ["purchase"],
  },
];

export function productsFor(loanTypeId: LoanTypeId | "all", purposeId: PurposeId | "all"): Product[] {
  return PRODUCTS.filter(
    (p) =>
      (loanTypeId === "all" || p.loanTypeId === loanTypeId) &&
      (purposeId === "all" || p.purposeIds.includes(purposeId))
  );
}

export function purposesFor(loanTypeId: LoanTypeId | "all"): Purpose[] {
  if (loanTypeId === "all") return PURPOSES;
  const ids = new Set(PRODUCTS.filter((p) => p.loanTypeId === loanTypeId).flatMap((p) => p.purposeIds));
  return PURPOSES.filter((p) => ids.has(p.id));
}

export function occupanciesFor(loanTypeId: LoanTypeId | "all", productId: string | "all"): Occupancy[] {
  if (productId !== "all") {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product?.occupancyOverride) {
      return OCCUPANCIES.filter((o) => product.occupancyOverride!.includes(o.id));
    }
  }
  if (loanTypeId === "all") return OCCUPANCIES;
  const ids = OCCUPANCY_BY_LOAN_TYPE[loanTypeId];
  return OCCUPANCIES.filter((o) => ids.includes(o.id));
}

export const REGIONS = ["Northeast", "Southeast", "Midwest", "Southwest", "West"] as const;
export type Region = (typeof REGIONS)[number];
