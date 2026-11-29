function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function addToCart(name, price, inputId) {
  const qty = Number(document.getElementById(inputId).value);
  if (!isValidQuantity(qty)) {
    alert("Please enter a positive whole number");
    return;
  }
  const cart = getCart();
  const item = cart.find(i => i.name === name);
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ name: name, price: price, qty: qty });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart");
}

function renderCart() {
  const body = document.getElementById("cart-body");
  if (!body) return;
  const cart = getCart();
  const amounts = cart.map(i => calculateAmount(i.price, i.qty));
  const subtotal = calculateCartTotal(amounts);
  const discount = calculateDiscount(subtotal);
  const finalPayable = calculateFinalPayable(subtotal);

  document.getElementById("empty-msg").style.display =
    cart.length === 0 ? "block" : "none";
  document.getElementById("cart-table").style.display =
    cart.length === 0 ? "none" : "table";

  body.innerHTML = cart.map((i, n) =>
    "<tr><td>" + i.name + "</td><td>Rs. " + i.price + "</td><td>" +
    i.qty + "</td><td>Rs. " + amounts[n] + "</td></tr>"
  ).join("");

  document.getElementById("subtotal").textContent =
    "Shopping subtotal: Rs. " + subtotal;
  document.getElementById("discount").textContent =
    "Discount: Rs. " + discount;
  document.getElementById("final").textContent =
    "Final payable: Rs. " + finalPayable;
}

renderCart();