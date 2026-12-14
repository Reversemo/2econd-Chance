(() => {
function mortgageCheckEstimate_(p, currentMonth) {
  const money = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const known = n => typeof n === 'number' && Number.isFinite(n);
  const threeMonthInterest = known(p.balance) && known(p.rate) ? money(p.balance * p.rate / 400) : null;
  if (known(p.quotedPenalty)) return {threeMonthInterest, indicativePenalty: p.quotedPenalty, basis: 'Lender quote entered — verify amount and validity'};
  if (p.rateType === 'Open') return {threeMonthInterest: null, indicativePenalty: 0, basis: 'Open mortgage — confirm contract and discharge fees'};
  if (p.rateType === 'Variable') return {threeMonthInterest, indicativePenalty: threeMonthInterest, basis: threeMonthInterest === null ? 'Needs balance and rate' : 'Three-month-interest estimate — confirm contract'};
  if (p.rateType === 'Fixed') {
    const monthNumber = month => Number(month.slice(0, 4)) * 12 + Number(month.slice(5, 7));
    const months = p.renewalMonth && currentMonth ? monthNumber(p.renewalMonth) - monthNumber(currentMonth) : 0;
    if (threeMonthInterest !== null && known(p.comparisonRate) && months > 0) {
      const ird = p.balance * Math.max(0, p.rate - p.comparisonRate) / 100 * months / 12;
      return {threeMonthInterest, indicativePenalty: money(Math.max(threeMonthInterest, ird)), basis: 'Simplified IRD estimate — lender quote required'};
    }
    return {threeMonthInterest, indicativePenalty: null, basis: 'Fixed mortgage — lender IRD review required'};
  }
  return {threeMonthInterest: null, indicativePenalty: null, basis: 'Confirm mortgage type and penalty terms'};
}
window.mortgageCheckEstimate = mortgageCheckEstimate_;
})();
