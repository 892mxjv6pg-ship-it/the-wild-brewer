// TWB Kombucha website script

// Default product data
// Each product entry contains a name, an associated emoji and a short
// description to help customers get a feel for the flavour.  These
// descriptive lines appear on the product cards for a more immersive
// shopping experience.  Prices are given per 750 ml bottle in Rupiah.
const defaultProducts = [
  {
    id: 0,
    name: "Passionfruit & Mint",
    emoji: "🍊🌿",
    stock: 8,
    price: 90000,
    description:
      "A refreshing medley of tangy passionfruit and cooling mint leaves for a bright, vibrant brew.",
  },
  {
    id: 1,
    name: "Ginger & Pineapple",
    emoji: "🫚🍍",
    stock: 5,
    price: 90000,
    description:
      "Warm ginger spice meets sweet pineapple tang. A bold, warming brew with a tropical finish.",
  },
  {
    id: 2,
    name: "Rosella & Watermelon",
    emoji: "🌺🍉",
    stock: 10,
    price: 90000,
    description:
      "Deep rosella hibiscus paired with juicy watermelon. Rich, fruity and beautifully vibrant.",
  },
  {
    id: 3,
    name: "Pineapple",
    emoji: "🍍",
    stock: 6,
    price: 90000,
    description:
      "Pure golden pineapple goodness. Sweet, tangy and sunshine in a bottle.",
  },
];

/**
 * Load product list from localStorage.  If nothing has been saved yet, return
 * the default product list and persist it immediately.
 */
function loadProducts() {
  const data = localStorage.getItem("twbProducts");
  if (!data) {
    saveProducts(defaultProducts);
    return JSON.parse(JSON.stringify(defaultProducts));
  }
  try {
    return JSON.parse(data);
  } catch (err) {
    console.warn("Error parsing stored products", err);
    saveProducts(defaultProducts);
    return JSON.parse(JSON.stringify(defaultProducts));
  }
}

/**
 * Persist product list to localStorage.
 */
function saveProducts(products) {
  localStorage.setItem("twbProducts", JSON.stringify(products));
}

/**
 * Render product cards on the shop section.  Each card displays a stylised
 * bottle illustration using CSS gradients, the product name, price, stock
 * information, a quantity selector and a clearly visible “Add to cart” button.
 * The layout borrows inspiration from modern ecommerce patterns to feel
 * warm and inviting.
 */
function renderProductCards() {
  const products = loadProducts();
  const container = document.getElementById("productsContainer");
  if (!container) return;
  container.innerHTML = "";
  // Gradient colours for each flavour.  These create the bottle colour.
  const gradients = [
    "linear-gradient(to bottom, #f6a96d, #e97b5a)", // Passionfruit & Mint (orange)
    "linear-gradient(to bottom, #f3cd79, #e5a867)", // Ginger & Pineapple (golden)
    "linear-gradient(to bottom, #ef8daf, #e17974)", // Rosella & Watermelon (pink)
    "linear-gradient(to bottom, #f5e06f, #e2b93b)", // Pineapple (yellow)
  ];
  products.forEach((prod) => {
    // Card wrapper
    const card = document.createElement("div");
    card.className =
      "bg-[var(--clr-card)] shadow-md rounded-2xl p-6 flex flex-col sm:flex-row gap-6 border border-gray-200";
    // Left section: bottle illustration and emoji overlay
    const left = document.createElement("div");
    left.className = "flex items-start";
    // Emoji badge on top of bottle
    const emojiBadge = document.createElement("div");
    emojiBadge.className = "text-3xl mb-2";
    emojiBadge.textContent = prod.emoji;
    // Bottle illustration
    const bottle = document.createElement("div");
    bottle.className = "bottle-shape flex-shrink-0";
    bottle.style.background = gradients[prod.id % gradients.length];
    bottle.style.boxShadow = "inset 0 0 4px rgba(0,0,0,0.1)";
    // Wrap emoji and bottle
    const bottleWrapper = document.createElement("div");
    bottleWrapper.className = "flex flex-col items-center";
    bottleWrapper.appendChild(emojiBadge);
    bottleWrapper.appendChild(bottle);
    left.appendChild(bottleWrapper);
    // Right section: text content
    const content = document.createElement("div");
    content.className = "flex-1";
    // Product name
    const name = document.createElement("h2");
    name.className = "text-xl font-semibold text-gray-800";
    name.textContent = prod.name;
    // Description
    const desc = document.createElement("p");
    desc.className = "mt-1 text-sm text-gray-600 italic";
    desc.textContent = prod.description || "";
    // Price line
    const price = document.createElement("p");
    price.className = "mt-2 text-amber-700 font-semibold text-lg";
    price.innerHTML = `Rp ${prod.price.toLocaleString('id-ID')} <span class='text-sm font-normal text-gray-600'>/ 750ml</span>`;
    // Stock line
    const stock = document.createElement("p");
    stock.className = "mt-1 text-sm text-gray-500";
    stock.innerHTML = `<span id="stock-${prod.id}">${prod.stock}</span> left`;
    // Quantity selector & add button container
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "mt-4 flex items-center gap-3 flex-wrap";
    // Quantity input with custom styling to look less like stock editing
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = 1;
    qtyInput.value = 1;
    qtyInput.max = prod.stock;
    qtyInput.id = `qty-${prod.id}`;
    qtyInput.className =
      "border border-gray-300 rounded px-3 py-1 w-20 text-center focus:outline-none focus:border-amber-500 appearance-none";
    qtyInput.oninput = () => {
      // Constrain quantity to the product's available stock
      const val = parseInt(qtyInput.value, 10);
      if (isNaN(val) || val < 1) qtyInput.value = 1;
      else if (val > prod.stock) qtyInput.value = prod.stock;
    };
    const qtyLabel = document.createElement("span");
    qtyLabel.className = "text-gray-600 text-sm";
    qtyLabel.textContent = "Qty:";
    const btn = document.createElement("button");
    btn.className =
      "bg-[var(--clr-primary)] hover:bg-[#593822] text-white font-medium py-2 px-5 rounded-full transition-colors";
    btn.textContent = "Add to Cart";
    btn.onclick = () => addToCart(prod.id);
    actionsDiv.appendChild(qtyLabel);
    actionsDiv.appendChild(qtyInput);
    actionsDiv.appendChild(btn);
    // Assemble content
    content.appendChild(name);
    content.appendChild(desc);
    content.appendChild(price);
    content.appendChild(stock);
    content.appendChild(actionsDiv);
    // Append left and right sections to card
    card.appendChild(left);
    card.appendChild(content);
    container.appendChild(card);
  });
}

// Cart state
let cart = [];

/**
 * Update the cart count indicator in the navigation bar.  It sums all
 * quantities in the cart and displays the total.  When the cart is empty
 * the indicator is cleared.  The indicator element has the ID
 * `cartCount` and is expected to live in the navigation bar.
 */
function updateCartIndicator() {
  const indicator = document.getElementById("cartCount");
  if (!indicator) return;
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  indicator.textContent = count > 0 ? count : "";
}

/**
 * Switch between the shop and cart views.  When switching to the cart view,
 * ensure the cart is rendered so recent changes appear.  Sections are
 * identified by IDs `shopSection` and `cartSection`.  The cart
 * section is hidden by default and made visible when selected.
 */
function switchView(view) {
  const shop = document.getElementById("shopSection");
  const cartSec = document.getElementById("cartSection");
  if (!shop || !cartSec) return;
  shop.classList.add("hidden");
  cartSec.classList.add("hidden");
  if (view === "cart") {
    cartSec.classList.remove("hidden");
    renderCart();
  } else {
    shop.classList.remove("hidden");
  }
}

/**
 * Add a product to the cart.  If the product is already in the cart,
 * increment its quantity.  Quantity values are always constrained by
 * available stock.  After adding to cart, re-render the cart summary.
 */
function addToCart(prodId) {
  const products = loadProducts();
  const prod = products.find((p) => p.id === prodId);
  if (!prod) return;
  const input = document.getElementById(`qty-${prodId}`);
  const qty = parseInt(input.value, 10);
  if (isNaN(qty) || qty <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }
  if (qty > prod.stock) {
    alert(`Only ${prod.stock} bottle(s) available for ${prod.name}.`);
    return;
  }
  const existing = cart.find((item) => item.id === prodId);
  if (existing) {
    if (existing.qty + qty > prod.stock) {
      alert(`Only ${prod.stock} bottle(s) available for ${prod.name}.`);
      return;
    }
    existing.qty += qty;
  } else {
    cart.push({ id: prodId, qty });
  }
  renderCart();
  // Update the cart indicator in the nav
  updateCartIndicator();
}

/**
 * Render the contents of the cart and the checkout summary.  If the cart
 * is empty, a friendly message is shown instead.  When items are in the
 * cart, each line displays the product name, quantity, line total and
 * a remove button.  The checkout instructions include the payment details
 * and the WhatsApp contact for sending proof of payment.  A final button
 * allows the user to confirm their purchase; stock levels will be reduced
 * at that point.
 */
function renderCart() {
  const products = loadProducts();
  const cartContainer = document.getElementById("cartContainer");
  if (!cartContainer) return;
  cartContainer.innerHTML = "";
  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "text-center text-gray-600";
    empty.textContent = "Your cart is empty.";
    cartContainer.appendChild(empty);
    return;
  }
  // Create a table-like layout
  let total = 0;
  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (!prod) return;
    const lineTotal = prod.price * item.qty;
    total += lineTotal;
    const row = document.createElement("div");
    row.className = "flex justify-between items-center mb-3";
    const nameQty = document.createElement("div");
    nameQty.className = "flex flex-col";
    nameQty.innerHTML = `<span class='font-medium'>${prod.name}</span><span class='text-sm text-gray-500'>${item.qty} × Rp${prod.price.toLocaleString('id-ID')}</span>`;
    const amount = document.createElement("div");
    amount.className = "text-right font-medium";
    amount.textContent = `Rp${lineTotal.toLocaleString('id-ID')}`;
    const removeBtn = document.createElement("button");
    removeBtn.className = "ml-4 text-red-500 hover:text-red-600";
    removeBtn.textContent = "×";
    removeBtn.title = "Remove from cart";
    removeBtn.onclick = () => {
      cart = cart.filter((c) => c.id !== item.id);
      renderCart();
    };
    row.appendChild(nameQty);
    row.appendChild(amount);
    row.appendChild(removeBtn);
    cartContainer.appendChild(row);
  });
  // Total row
  const totalRow = document.createElement("div");
  totalRow.className = "flex justify-between items-center border-t pt-3 mt-3";
  const totalLabel = document.createElement("span");
  totalLabel.className = "font-semibold";
  totalLabel.textContent = "Total";
  const totalAmount = document.createElement("span");
  totalAmount.className = "font-semibold";
  totalAmount.textContent = `Rp${total.toLocaleString('id-ID')}`;
  totalRow.appendChild(totalLabel);
  totalRow.appendChild(totalAmount);
  cartContainer.appendChild(totalRow);
  // Payment instructions
  const instructions = document.createElement("div");
  instructions.className = "mt-4 text-sm text-gray-700 leading-relaxed";
  instructions.innerHTML =
    `Silakan transfer total pembayaran ke rekening <strong>BCA - Preston Patrick Lee - 8725197299</strong>.<br>` +
    `Setelah transfer, kirim bukti pembayaran ke WhatsApp <a href="https://wa.me/6287702515803" target="_blank" class="text-teal-600 underline">0877 0251 5803</a> dan sebutkan pilihan rasa Anda.`;
  cartContainer.appendChild(instructions);
  // Confirm button
  const checkoutBtn = document.createElement("button");
  checkoutBtn.className =
    "mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded";
  checkoutBtn.textContent = "Confirm Purchase";
  checkoutBtn.onclick = () => confirmPurchase();
  cartContainer.appendChild(checkoutBtn);

  // Update cart indicator because quantities may have changed
  updateCartIndicator();
}

/**
 * After the user has confirmed their purchase, this function reduces the
 * stock numbers for each item in the cart, saves the updated product list
 * and clears the cart.  An alert thanks the user for their order and
 * prompts them to complete the payment.  The UI is refreshed to reflect
 * the new stock and empty cart.
 */
function confirmPurchase() {
  const products = loadProducts();
  // Update product stock
  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.qty);
    }
  });
  saveProducts(products);
  // Show thank you message
  alert(
    "Thank you for your order! Please complete the bank transfer and send proof of payment via WhatsApp."
  );
  // Reset cart and refresh UI
  cart = [];
  renderProductCards();
  renderCart();
  updateCartIndicator();
}

/**
 * Admin panel functionality.  Provides an interface to modify stock values
 * or prices for each product.  This function builds the admin panel
 * dynamically once the PIN has been verified.  Admin actions are
 * persisted to localStorage.
 */
function renderAdminPanel() {
  const panel = document.getElementById("adminPanel");
  if (!panel) return;
  const products = loadProducts();
  panel.innerHTML = "";
  const table = document.createElement("table");
  table.className = "min-w-full divide-y divide-gray-200";
  // Header
  const thead = document.createElement("thead");
  thead.innerHTML =
    `<tr><th class='px-4 py-2 text-left text-sm font-semibold text-gray-700'>Product</th>` +
    `<th class='px-4 py-2 text-left text-sm font-semibold text-gray-700'>Stock</th>` +
    `<th class='px-4 py-2 text-left text-sm font-semibold text-gray-700'>Adjust</th></tr>`;
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  products.forEach((prod) => {
    const tr = document.createElement("tr");
    tr.className = "bg-white/70 backdrop-blur-sm";
    tr.innerHTML =
      `<td class='px-4 py-2'>${prod.name}</td>` +
      `<td class='px-4 py-2'><input type='number' min='0' id='admin-stock-${prod.id}' value='${prod.stock}' class='w-20 border rounded px-2 py-1'></td>` +
      `<td class='px-4 py-2 space-x-2'>` +
      `<button class='bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded' onclick='incrementStock(${prod.id},1)'>+1</button>` +
      `<button class='bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded' onclick='incrementStock(${prod.id},-1)'>-1</button>` +
      `</td>`;
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  panel.appendChild(table);
  // Save button
  const saveBtn = document.createElement("button");
  saveBtn.className = "mt-4 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded";
  saveBtn.textContent = "Save Stock";
  saveBtn.onclick = () => saveAdminChanges();
  panel.appendChild(saveBtn);
}

/**
 * Increase or decrease the stock value for a given product on the admin
 * panel.  This helper reads the current value from the input element and
 * updates it, enforcing a minimum of zero.
 */
function incrementStock(id, delta) {
  const input = document.getElementById(`admin-stock-${id}`);
  if (!input) return;
  let value = parseInt(input.value || "0", 10);
  if (isNaN(value)) value = 0;
  value = Math.max(0, value + delta);
  input.value = value;
}

/**
 * Persist admin stock changes back to localStorage.  After saving, the
 * admin is notified and any open index pages will reflect the updated
 * stock levels on next load or manual refresh.
 */
function saveAdminChanges() {
  const products = loadProducts();
  products.forEach((prod) => {
    const input = document.getElementById(`admin-stock-${prod.id}`);
    if (!input) return;
    const value = parseInt(input.value || "0", 10);
    prod.stock = Math.max(0, isNaN(value) ? prod.stock : value);
  });
  saveProducts(products);
  alert("Stock updated successfully.");
}

/**
 * Verify the PIN entered on the admin login screen.  If correct,
 * hide the login form and display the admin panel.
 */
function checkPin() {
  const pinInput = document.getElementById("adminPinInput");
  const entered = pinInput.value.trim();
  // Hard-coded demo PIN; in a real application this should be securely
  // handled on the server side
  if (entered === "200411") {
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    renderAdminPanel();
  } else {
    alert("Incorrect PIN.");
  }
}

// Initialize appropriate page on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "index") {
    // Render initial shop view and cart summary
    renderProductCards();
    renderCart();
    updateCartIndicator();
    // Set up navigation handlers
    const navShop = document.getElementById("navShop");
    const navCart = document.getElementById("navCart");
    const navOwner = document.getElementById("navOwner");
    if (navShop) navShop.onclick = () => {
      switchView("shop");
    };
    if (navCart) navCart.onclick = () => {
      switchView("cart");
    };
    if (navOwner) navOwner.onclick = () => {
      window.location.href = "admin.html";
    };
  } else if (page === "admin") {
    // No additional setup required; the login form and admin logic handle themselves
  }
});
