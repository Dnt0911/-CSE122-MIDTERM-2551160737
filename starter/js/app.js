// Bài thi CSE122: viết JavaScript tại đây.
const PRODUCTS = {
  1: { name: "Gói Gym Cơ bản", price: 699000, image: "assets/images/item-01.jpg" },
  2: { name: "Gói Yoga Thư giãn", price: 799000, image: "assets/images/item-02.jpg" },
  3: { name: "Gói PT Cá nhân", price: 1990000, image: "assets/images/item-03.jpg" },
};

const cart = {}; 

const cartBody = document.querySelector("#cartBody");
const form = document.querySelector("#checkoutForm");
const message = document.querySelector("#formMessage");

const formatMoney = (value) => value.toLocaleString("vi-VN") + " đ";

function renderCart() {
  let count = 0;
  let total = 0;

  const rows = Object.entries(cart).map(([id, qty]) => {
    const { name, price, image } = PRODUCTS[id];
    count += qty;
    total += price * qty;

    return `
      <tr data-id="${id}">
        <td class="fw-bold"><img src="${image}" alt="${name}">${name}</td>
        <td>${formatMoney(price)}</td>
        <td>
          <div class="qty">
            <button type="button" data-action="decrease" aria-label="Giảm số tháng">−</button>
            <span>${qty}</span>
            <button type="button" data-action="increase" aria-label="Tăng số tháng">+</button>
          </div>
        </td>
        <td class="line-total">${formatMoney(price * qty)}</td>
        <td><button type="button" class="btn-remove" data-action="remove">Xóa</button></td>
      </tr>`;
  });

  cartBody.innerHTML = rows.join("") ||
    '<tr><td colspan="5" class="text-center text-muted">Giỏ hàng đang trống</td></tr>';
  document.querySelector("#cartCount").textContent = count;
  document.querySelector("#cartTotal").textContent = formatMoney(total);
}


document.querySelectorAll(".btn-add").forEach((button) => {
  button.addEventListener("click", () => {
    const { id } = button.dataset;
    cart[id] = (cart[id] || 0) + 1;
    message.innerHTML = "";
    renderCart();
  });
});


cartBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { id } = button.closest("tr").dataset;
  const { action } = button.dataset;

  if (action === "increase") cart[id]++;
  if (action === "decrease" && cart[id] > 1) cart[id]--;
  if (action === "remove") delete cart[id];
  renderCart();
});

document.querySelector("#clearCart").addEventListener("click", () => {
  Object.keys(cart).forEach((id) => delete cart[id]);
  renderCart();
});


function showMessage(type, text) {
  message.innerHTML = `<div class="alert alert-${type} mb-0">${text}</div>`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.innerHTML = "";

  const rules = {
    name: (value) => value !== "",
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    phone: (value) => /^\d{10}$/.test(value),
  };

  let isValid = true;
  Object.entries(rules).forEach(([id, check]) => {
    const input = document.getElementById(id);
    const ok = check(input.value.trim());
    input.classList.toggle("is-invalid", !ok);
    if (!ok) isValid = false;
  });

  if (!isValid) return;
  if (Object.keys(cart).length === 0) {
    showMessage("warning", "Giỏ hàng đang trống. Vui lòng chọn gói tập.");
    return;
  }

  form.reset();
  showMessage("success", "Đăng ký thành công!");
});


form.addEventListener("input", (event) => event.target.classList.remove("is-invalid"));


const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.toggle("active", item === link));
  });
});

renderCart();
