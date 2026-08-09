import { LOAN_TYPES, PRODUCTS, PURPOSES, OCCUPANCY_BY_LOAN_TYPE, REGIONS, LoanTypeId, PurposeId, OccupancyId, Region } from "./domain";

// Deterministic PRNG (mulberry32) so server-render and client-hydration produce
// identical sample data — Math.random() here would cause a hydration mismatch.
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260809);
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)];
const randInt = (min: number, max: number) => Math.floor(min + rand() * (max - min + 1));

export interface Broker {
  id: string;
  name: string;
  region: Region;
}

const FIRST_NAMES = [
  "Maria", "James", "Aisha", "Wei", "Carlos", "Priya", "Noah", "Sofia", "Liam", "Fatima",
  "Ethan", "Grace", "Diego", "Hannah", "Raj", "Olivia", "Marcus", "Elena", "Jamal", "Chloe",
  "Anton", "Yuki", "Isabella", "Samuel", "Nadia",
];
const LAST_NAMES = [
  "Alvarez", "Bennett", "Chowdhury", "Delgado", "Eriksson", "Fitzgerald", "Gomez", "Harrington",
  "Ibrahim", "Jansen", "Kowalski", "Lindqvist", "Martinez", "Nakamura", "O'Connor", "Patel",
  "Quintero", "Rousseau", "Silva", "Thompson", "Ueda", "Vasquez", "Whitfield", "Xiong", "Young",
];

const REGION_CODE: Record<Region, string> = {
  Northeast: "NE",
  Southeast: "SE",
  Midwest: "MW",
  Southwest: "SW",
  West: "WE",
};

export const BROKERS: Broker[] = REGIONS.flatMap((region) => {
  const count = randInt(4, 6);
  return Array.from({ length: count }, (_, i) => {
    const first = pick(FIRST_NAMES);
    const last = pick(LAST_NAMES);
    return {
      id: `${REGION_CODE[region]}-${i + 1}`,
      name: `${first} ${last}`,
      region,
    };
  });
});

export interface LoanTransaction {
  brokerId: string;
  region: Region;
  year: number;
  month: number; // 1-12
  loanTypeId: LoanTypeId;
  purposeId: PurposeId;
  productId: string;
  occupancyId: OccupancyId;
  volume: number; // loan amount in USD
}

// Realistic loan-amount bands by loan type (used to make Volume rankings behave
// differently from Unit rankings — e.g. a broker closing fewer Jumbo/Non-QM loans
// can out-rank one closing many small FHA loans on Volume).
const VOLUME_BAND: Record<LoanTypeId, [number, number]> = {
  conventional: [220_000, 550_000],
  fha: [160_000, 380_000],
  va: [180_000, 420_000],
  usda: [140_000, 320_000],
  jumbo: [850_000, 2_600_000],
  nonqm: [320_000, 1_400_000],
  heloc: [25_000, 150_000],
};

function generateTransactions(): LoanTransaction[] {
  const transactions: LoanTransaction[] = [];
  const periods: { year: number; month: number }[] = [];
  for (let m = 1; m <= 12; m++) periods.push({ year: 2025, month: m });
  for (let m = 1; m <= 7; m++) periods.push({ year: 2026, month: m });

  for (const broker of BROKERS) {
    for (const period of periods) {
      const dealsThisMonth = randInt(0, 5);
      for (let i = 0; i < dealsThisMonth; i++) {
        const loanType = pick(LOAN_TYPES);
        const products = PRODUCTS.filter((p) => p.loanTypeId === loanType.id);
        const product = pick(products);
        const purposeId = pick(product.purposeIds);
        const eligibleOccupancy = product.occupancyOverride ?? OCCUPANCY_BY_LOAN_TYPE[loanType.id];
        const occupancyId = pick(eligibleOccupancy);
        const [min, max] = VOLUME_BAND[loanType.id];
        const volume = Math.round(randInt(min, max) / 1000) * 1000;

        transactions.push({
          brokerId: broker.id,
          region: broker.region,
          year: period.year,
          month: period.month,
          loanTypeId: loanType.id,
          purposeId,
          productId: product.id,
          occupancyId,
          volume,
        });
      }
    }
  }
  return transactions;
}

export const TRANSACTIONS: LoanTransaction[] = generateTransactions();

export const AVAILABLE_YEARS = [2025, 2026];
export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export { PURPOSES };
