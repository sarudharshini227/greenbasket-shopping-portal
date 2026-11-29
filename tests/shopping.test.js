const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateAmount,
  calculateCartTotal,
  calculateFinalPayable
} = require("../business-logic.js");

test("TC-01: Price Rs. 120 x quantity 2 = Rs. 240", () => {
  assert.equal(calculateAmount(120, 2), 240);
});

test("TC-02: Cart amounts 240, 60, 120 = Rs. 420", () => {
  assert.equal(calculateCartTotal([240, 60, 120]), 420);
});

test("TC-03: Empty cart = Rs. 0", () => {
  assert.equal(calculateCartTotal([]), 0);
});

test("TC-04: Final payable for subtotal Rs. 600 with 10% discount = Rs. 540", () => {
  assert.equal(calculateFinalPayable(600), 540);
});