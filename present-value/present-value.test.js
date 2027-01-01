const test = require('node:test');
const assert = require('node:assert/strict');
const { periodRate, presentValue } = require('./present-value.js');

const near = (actual, expected, tolerance = 0.005) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

test('single amount: 1,21,000 in 2 years at 10% is 1,00,000', () =>
  near(presentValue({ future: 121000, rate: 0.1, periods: 2 }).total, 100000));

test('annuity factors match published tables (10%, 5 periods)', () => {
  near(presentValue({ rate: 0.1, periods: 5 }).annuity, 3.7908, 0.00005);
  near(presentValue({ rate: 0.1, periods: 5 }).factor, 0.6209, 0.00005);
  near(presentValue({ rate: 0.1, periods: 5, atStart: true }).annuity, 4.1699, 0.00005);
});

test('a bond at its coupon rate is worth its face value', () =>
  near(presentValue({ future: 1000, payment: 80, rate: 0.08, periods: 10 }).total, 1000));

test('agrees with discounting each payment separately', () => {
  for (const rate of [-0.02, 1e-9, 0.01, 0.3]) for (const atStart of [false, true]) {
    let sum = 500 / (1 + rate) ** 36;
    for (let k = 1; k <= 36; k++) sum += 100 / (1 + rate) ** (atStart ? k - 1 : k);
    near(presentValue({ future: 500, payment: 100, rate, periods: 36, atStart }).total, sum, 1e-5);
  }
});

test('zero rate, zero periods and negative amounts', () => {
  assert.equal(presentValue({ future: 500, payment: 100, rate: 0, periods: 12 }).total, 1700);
  assert.equal(presentValue({ future: 500, payment: 100, rate: 0.1, periods: 0 }).total, 500);
  near(presentValue({ future: -121, rate: 0.1, periods: 2 }).total, -100);
});

test('very long periods: payments approach payment / rate', () =>
  near(presentValue({ future: 1e6, payment: 100, rate: 0.1, periods: 1e5 }).total, 1000));

test('annual rate to monthly rate', () => {
  near(periodRate(0.12, 12, 'nominal'), 0.01, 1e-12);
  near(periodRate(0.12, 12, 'effective'), 0.00948879, 1e-8);
  near(periodRate(0.1, 1, 'effective'), 0.1, 1e-12);
});
