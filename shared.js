// Code that more than one calculator needs: rates, reading inputs and showing numbers.
{
  // Turns an annual rate (0.1 = 10%) into the rate for one period.
  // 'effective': the annual rate already includes compounding.
  // 'nominal': the annual rate is divided equally over the periods.
  const periodRate = (annual, perYear, basis) =>
    basis === 'nominal' ? annual / perYear : Math.expm1(Math.log1p(annual) / perYear);

  // Ignores commas, spaces, % and any currency symbol.
  // Empty text gives `empty`. Anything that isn't a plain number gives NaN.
  const parseNumber = (text, empty = NaN) => {
    text = text.replace(/[,\s\p{Sc}%]/gu, '').replace('−', '-');
    if (text === '') return empty;
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN;
  };

  // Amounts look like 1,234,567.89, with no currency
  const amountFormat = new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formatAmount = value => amountFormat.format(Math.abs(value) < 0.005 ? 0 : value);
  const decimals = (value, digits) => new Intl.NumberFormat('en', { maximumFractionDigits: digits }).format(value);

  const $ = id => document.getElementById(id);

  // Takes { input id: message }, with '' for no error. Returns whether there were any.
  const showErrors = errors => {
    for (const id in errors) {
      $(id + '-error').textContent = errors[id];
      $(id).setAttribute('aria-invalid', Boolean(errors[id]));
    }
    return Object.values(errors).some(Boolean);
  };

  // Reads one amount plus the payment, rate, years, per-year, basis and timing inputs.
  // Shows any errors on the page, and returns null if there are some.
  const readCashFlows = amountId => {
    const read = (id, empty) => parseNumber($(id).value, empty);
    const amount = read(amountId, 0), payment = read('payment', 0);
    const rate = read('rate'), years = read('years');
    const perYear = Number($('per-year').value);
    let periods = years * perYear;
    const whole = Math.abs(periods - Math.round(periods)) < 1e-6;
    if (whole) periods = Math.round(periods);

    const failed = showErrors({
      [amountId]: Number.isFinite(amount) ? '' : 'Enter a number, such as 100,000.',
      payment: Number.isFinite(payment) ? '' : 'Enter a number, or 0 for no payments.',
      rate: !Number.isFinite(rate) ? 'Enter a rate, such as 10.' : rate <= -100 ? 'Enter a rate above -100%.' : '',
      years: !Number.isFinite(years) || years < 0 ? 'Enter 0 or more years.'
        : payment && !whole ? 'With payments, the years must make a whole number of periods.' : '',
    });
    return failed ? null : {
      amount, payment, periods, whole,
      rate: periodRate(rate / 100, perYear, $('basis').value),
      atStart: $('timing').value === 'start',
    };
  };

  const api = { periodRate, parseNumber, formatAmount, decimals, showErrors, readCashFlows };
  if (typeof module === 'object') module.exports = api;
  else globalThis.Shared = api;
}
