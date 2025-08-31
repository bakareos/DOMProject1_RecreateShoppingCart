// Select total price display
const totalElement = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".card-body").forEach((product) => {
    let unitPriceText = product.querySelector(".unit-price").innerText;
    // Remove $ and spaces if present
    unitPriceText = unitPriceText.replace(/\$/g, '').replace(/ /g, '');
    const unitPrice = parseInt(unitPriceText) || 0;
    const quantity = parseInt(product.querySelector(".quantity").innerText) || 0;
    total += unitPrice * quantity;
  });
  totalElement.innerText = "$" + total;
}

// Add event listeners to each product
document.querySelectorAll(".card-body").forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const trashBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");
  const quantityElement = product.querySelector(".quantity");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    quantityElement.innerText = parseInt(quantityElement.innerText) + 1;
    updateTotal();
  });

  // Decrease quantity (not below 0)
  minusBtn.addEventListener("click", () => {
    if (parseInt(quantityElement.innerText) > 0) {
      quantityElement.innerText = parseInt(quantityElement.innerText) - 1;
      updateTotal();
    }
  });

  // Delete product
  trashBtn.addEventListener("click", () => {
    product.remove();
    updateTotal();
  });

  // Like product (toggle heart color)
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("text-danger"); // Bootstrap red
  });
});
