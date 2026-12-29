// Product profit calculator — OMEGA DIAMOND COMMERCE 50.0
// All amounts in dollars. Target: 30%+ contribution margin after variable costs.
export function underwrite({ price, productCost = 0, shippingCost = 0, platformFeePct = 0, processingPct = 2.9, processingFixed = 0.30, adCostPerOrder = 0, returnAllowancePct = 0 }) {
  if (!(price > 0)) throw new Error('price must be positive');
  const platformFee = price * platformFeePct / 100;
  const processing = price * processingPct / 100 + processingFixed;
  const returnAllowance = price * returnAllowancePct / 100;
  const totalCosts = productCost + shippingCost + platformFee + processing + adCostPerOrder + returnAllowance;
  const netProfit = price - totalCosts;
  const marginPct = netProfit / price * 100;
  return { price, totalCosts: round(totalCosts), netProfit: round(netProfit), marginPct: round(marginPct), verdict: marginPct >= 30 ? 'PURSUE' : marginPct >= 15 ? 'HOLD' : 'REJECT' };
}
const round = n => Math.round(n * 100) / 100;
