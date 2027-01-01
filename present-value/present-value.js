// Present value math. No page code here, so it can be tested alone.
{
  // Turns an annual rate (0.1 = 10%) into the rate for one period.
  // 'effective': the annual rate already includes compounding.
  // 'nominal': the annual rate is divided equally over the periods.
  const periodRate = (annual, perYear, basis) =>
    basis === 'nominal' ? annual / perYear : Math.expm1(Math.log1p(annual) / perYear);

  // future: one amount received after n periods
  // payment: equal amount in each of n periods
  // rate: rate for one period, above -1
  // atStart: payments fall at the start of each period instead of the end
  const presentValue = ({ future = 0, payment = 0, rate, periods, atStart = false }) => {
    const factor = Math.exp(-periods * Math.log1p(rate));
    const annuity = rate === 0
      ? periods
      : -Math.expm1(-periods * Math.log1p(rate)) / rate * (atStart ? 1 + rate : 1);
    const single = future * factor;
    const payments = payment * annuity;
    return { single, payments, total: single + payments, factor, annuity };
  };

  const api = { periodRate, presentValue };
  if (typeof module === 'object') module.exports = api;
  else globalThis.PresentValue = api;
}
