const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const searchButton = document.querySelector(".search-button");
const searchPanel = document.querySelector(".search-panel");
const searchForm = document.querySelector(".search-form");
const announcement = document.querySelector(".announcement");
const toast = document.querySelector(".toast");
const cartCount = document.querySelector(".cart-count");
let cartItems = 0;

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

searchButton.addEventListener("click", () => {
  const isOpen = searchPanel.classList.toggle("open");
  searchPanel.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) document.querySelector("#site-search").focus();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.querySelector("#site-search").value.trim();
  showToast(query ? `"${query}" için arama başlatıldı` : "Aramak istediğiniz ürünü yazın");
});

document.querySelector(".announcement-close").addEventListener("click", () => {
  announcement.remove();
});

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isActive = button.classList.toggle("active");
    button.textContent = isActive ? "♥" : "♡";
    const productName = button.closest(".product-card").dataset.name;
    showToast(isActive ? `${productName} favorilere eklendi` : `${productName} favorilerden çıkarıldı`);
  });
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    const productName = button.closest(".product-card").dataset.name;
    showToast(`${productName} sepete eklendi`);
  });
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  showToast("Bülten kaydınız oluşturuldu");
  input.value = "";
});

const productGrid = document.querySelector(".product-grid");
document.querySelector(".slider-next").addEventListener("click", () => {
  productGrid.scrollBy({ left: 260, behavior: "smooth" });
});
document.querySelector(".slider-prev").addEventListener("click", () => {
  productGrid.scrollBy({ left: -260, behavior: "smooth" });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}
