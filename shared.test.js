const test = require('node:test');
const assert = require('node:assert/strict');
const { periodRate, parseNumber, rupees } = require('./shared.js');

const near = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

test('annual rate to monthly rate', () => {
  near(periodRate(0.12, 12, 'nominal'), 0.01, 1e-12);
  near(periodRate(0.12, 12, 'effective'), 0.00948879, 1e-8);
  near(periodRate(0.1, 1, 'effective'), 0.1, 1e-12);
});

test('reads typed numbers', () => {
  assert.equal(parseNumber('₹1,00,000.50'), 100000.5);
  assert.equal(parseNumber('−5%'), -5);
  assert.equal(parseNumber('', 0), 0);
  for (const text of ['', 'abc', '1e5', '1.2.3', '-']) assert.equal(parseNumber(text), NaN);
});

test('shows rupees with Indian grouping and no negative zero', () => {
  assert.equal(rupees(1234567.891), '₹12,34,567.89');
  assert.equal(rupees(-0.001), '₹0.00');
});
