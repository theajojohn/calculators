// Future value math. No page code here, so it can be tested alone.
{
  // amount: one amount invested now
  // payment: equal amount in each of n periods
  // rate: rate for one period, above -1
  // atStart: payments fall at the start of each period instead of the end
  const futureValue = ({ amount = 0, payment = 0, rate, periods, atStart = false }) => {
    const growth = periods * Math.log1p(rate);
    const factor = Math.exp(growth);
    const annuity = rate === 0 ? periods : Math.expm1(growth) / rate * (atStart ? 1 + rate : 1);
    // 0 stays 0 even when a factor is too large for a number to hold
    const single = amount && amount * factor;
    const payments = payment && payment * annuity;
    return { single, payments, total: single + payments, factor, annuity };
  };

  const api = { futureValue };
  if (typeof module === 'object') module.exports = api;
  else globalThis.FutureValue = api;
}
