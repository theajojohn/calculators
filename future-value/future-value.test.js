const test = require('node:test');
const assert = require('node:assert/strict');
const { futureValue } = require('./future-value.js');
const { presentValue } = require('../present-value/present-value.js');

const near = (actual, expected, tolerance = 0.005) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

test('single amount: 1,00,000 for 2 years at 10% is 1,21,000', () =>
  near(futureValue({ amount: 100000, rate: 0.1, periods: 2 }).total, 121000));

test('factors match published tables (10%, 5 periods)', () => {
  near(futureValue({ rate: 0.1, periods: 5 }).factor, 1.6105, 0.00005);
  near(futureValue({ rate: 0.1, periods: 5 }).annuity, 6.1051, 0.00005);
  near(futureValue({ rate: 0.1, periods: 5, atStart: true }).annuity, 6.7156, 0.00005);
});

test('agrees with growing the balance one period at a time', () => {
  for (const rate of [-0.02, 0, 1e-9, 0.01, 0.3]) for (const atStart of [false, true]) {
    let balance = 500;
    for (let k = 1; k <= 36; k++) balance = atStart ? (balance + 100) * (1 + rate) : balance * (1 + rate) + 100;
    near(futureValue({ amount: 500, payment: 100, rate, periods: 36, atStart }).total / balance, 1, 1e-10);
  }
});

test('undoes the present value calculator', () => {
  const flows = { payment: 250, rate: 0.008, periods: 60, atStart: true };
  const today = presentValue(flows).total;
  near(futureValue({ amount: today, rate: 0.008, periods: 60 }).total, futureValue(flows).total);
});

test('zero periods, negative amounts and very large results', () => {
  assert.equal(futureValue({ amount: 500, payment: 100, rate: 0.1, periods: 0 }).total, 500);
  near(futureValue({ amount: -100, rate: 0.1, periods: 2 }).total, -121);
  assert.equal(futureValue({ amount: 1, rate: 0.1, periods: 1e5 }).total, Infinity);
});
