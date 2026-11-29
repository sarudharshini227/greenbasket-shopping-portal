const DISCOUNT_PERCENT = 10;
const DISCOUNT_LIMIT = 500;

function isValidQuantity(qty) {
  return Number.isInteger(qty) && qty > 0;
}

function calculateAmount(price, qty) {
  return price * qty;
}

function calculateCartTotal(amounts) {
  return amounts.reduce((sum, a) => sum + a, 0);
}

function calculateDiscount(subtotal) {
  if (subtotal >= DISCOUNT_LIMIT) {
    return (subtotal * DISCOUNT_PERCENT) / 100;
  }
  return 0;
}

function calculateFinalPayable(subtotal) {
  return subtotal - calculateDiscount(subtotal);
}

if (typeof module !== "undefined") {
  module.exports = {
    isValidQuantity,
    calculateAmount,
    calculateCartTotal,
    calculateDiscount,
    calculateFinalPayable
  };
}