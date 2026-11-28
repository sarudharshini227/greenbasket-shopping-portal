function isValidQuantity(qty) {
  return Number.isInteger(qty) && qty > 0;
}

function calculateAmount(price, qty) {
  return price * qty;
}

function calculateCartTotal(amounts) {
  return amounts.reduce((sum, a) => sum + a, 0);
}

if (typeof module !== "undefined") {
  module.exports = { isValidQuantity, calculateAmount, calculateCartTotal };
}