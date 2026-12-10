// Keep links shared before the sections moved to their own pages working.
const previousSection = window.location.hash.slice(1);
if (document.querySelector(".hero") && ["snacks", "goodness", "contact"].includes(previousSection)) {
  window.location.replace(previousSection + ".html");
}

const basketStatus = document.querySelector("#basket-status");
let basketCount = 0;

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    basketCount += 1;
    const product = button.dataset.product;
    basketStatus.textContent = `${product} added — ${basketCount} ${basketCount === 1 ? "snack" : "snacks"} in your basket. Get in touch to place your order.`;
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get("name").trim();
  document.querySelector("#form-status").textContent = `Thanks, ${name}! Your note is ready to be connected to the business inbox.`;
  event.currentTarget.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
