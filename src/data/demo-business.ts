/**
 * The ONE place for every sample number on the landing page.
 * Change a number here and every section stays consistent.
 * Later, the dashboard will receive this same shape from the API.
 *
 * Story: November revenue fell 12% vs October; Product B caused most of it.
 */

const month = (m: number) => new Date(Date.UTC(2026, m, 1)); // 0 = January

export type ProductId = "a" | "b" | "c";

export const demoBusiness = {
  currentMonth: month(10), // November
  previousMonth: month(9), // October

  revenue: {
    current: 132_000,
    previous: 150_000,
    monthly: [
      { month: month(5), value: 128_000 },
      { month: month(6), value: 134_000 },
      { month: month(7), value: 139_000 },
      { month: month(8), value: 145_000 },
      { month: month(9), value: 150_000 },
      { month: month(10), value: 132_000 },
    ],
  },

  products: [
    { id: "a", revenue: 57_400, change: -0.044 },
    { id: "b", revenue: 35_500, change: -0.29, lost: 14_500 },
    { id: "c", revenue: 39_100, change: -0.022 },
  ] satisfies { id: ProductId; revenue: number; change: number; lost?: number }[],

  biggestDecliner: "b" as ProductId,
  connectedSources: 4,
  lapsedRegulars: 38,

  // Share of orders from returning customers, weeks 1–4 of November
  returningShareByWeek: [0.38, 0.4, 0.42, 0.44],

  // Orders per week; the last two weeks dropped
  weeklyOrders: [212, 208, 176, 174],

  insights: {
    refundProduct: "c" as ProductId,
    refundProductChange: -0.022,
    weekendGap: -0.18,
    returningSpendMultiple: 1.4,
  },
};

// ---- Derived values: computed from the data above, never typed by hand ----

/** −0.12 */
export const revenueChange = demoBusiness.revenue.current / demoBusiness.revenue.previous - 1;

const decliner = demoBusiness.products.find((p) => p.id === demoBusiness.biggestDecliner)!;

/** money lost by the biggest decliner (14,500) */
export const declinerLoss = decliner.lost ?? 0;

/** how much of the whole drop came from that product (≈ 0.81) */
export const declineShare = declinerLoss / (demoBusiness.revenue.previous - demoBusiness.revenue.current);

/** the product with the most revenue (used to scale the product bars) */
export const topProductRevenue = Math.max(...demoBusiness.products.map((p) => p.revenue));

/** the biggest monthly revenue (used to scale the revenue bars) */
export const peakMonthlyRevenue = Math.max(...demoBusiness.revenue.monthly.map((m) => m.value));

/** weeks that dropped more than 10% below week 1 (shown in red) */
export const droppedWeeks = demoBusiness.weeklyOrders.map((orders, _, all) => orders < all[0] * 0.9);
