const test = require('node:test');
const assert = require('node:assert/strict');
const { periodRate, parseNumber, formatAmount, decimals } = require('./shared.js');

const near = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

test('annual rate to monthly rate', () => {
  near(periodRate(0.12, 12, 'nominal'), 0.01, 1e-12);
  near(periodRate(0.12, 12, 'effective'), 0.00948879, 1e-8);
  near(periodRate(0.1, 1, 'effective'), 0.1, 1e-12);
});

test('reads typed numbers', () => {
  assert.equal(parseNumber('100,000.50'), 100000.5);
  for (const text of ['₹1,00,000.50', '$100,000.50', '100 000.50 €']) assert.equal(parseNumber(text), 100000.5);
  assert.equal(parseNumber('−5%'), -5);
  assert.equal(parseNumber('', 0), 0);
  for (const text of ['', 'abc', '1e5', '1.2.3', '-']) assert.equal(parseNumber(text), NaN);
});

test('shows amounts with international grouping, no currency and no negative zero', () => {
  assert.equal(formatAmount(1234567.891), '1,234,567.89');
  assert.equal(formatAmount(-1234.5), '-1,234.50');
  assert.equal(formatAmount(-0.001), '0.00');
  assert.equal(decimals(1234567.891, 2), '1,234,567.89');
});
