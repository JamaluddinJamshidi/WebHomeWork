const products = [
  {name:"قلم آبی",english:"Blue pen",category:"قلم",price:35,icon:"🖊️",color:"#e9e5fb"},
  {name:"کتابچهٔ خط‌دار",english:"Lined notebook",category:"کتابچه",price:85,icon:"📓",color:"#fce3d4"},
  {name:"کتاب داستان کودک",english:"Children’s storybook",category:"کتاب",price:170,icon:"📚",color:"#e1eddb"},
  {name:"مداد رنگهٔ ۱۲ رنگ",english:"12 colored pencils",category:"نقاشی",price:220,icon:"✏️",color:"#fce5ec"},
  {name:"قلم سیاه",english:"Black pen",category:"قلم",price:40,icon:"🖋️",color:"#dfeaf8"},
  {name:"کتابچهٔ طراحی",english:"Sketchbook",category:"کتابچه",price:125,icon:"📒",color:"#faecd1"},
  {name:"کتاب آموزش نقاشی",english:"Drawing guide",category:"کتاب",price:195,icon:"📖",color:"#e9e5fb"},
  {name:"آبرنگ و برس",english:"Watercolors and brush",category:"نقاشی",price:280,icon:"🎨",color:"#fce3d4"}
];
const cart = products.map(() => 0);
const grid = document.querySelector("#grid");
const search = document.querySelector("#search");
const dialog = document.querySelector("#cart");
const count = document.querySelector("#count");
const items = document.querySelector("#cart-items");
const total = document.querySelector("#total");
let category = "همه";
let language = document.documentElement.lang === "en" ? "en" : "fa";
const copy = {
 fa: {
    home:"خانه", backToTop:"بازگشت به بالا", navigation:"پیوندهای سایت", footerNavigation:"پیوندهای پایین صفحه",
    products:"محصولات", cart:"سبد خرید", shop:"فروشگاه قرطاسیه",
    heroLine1:"برای نوشتن،", heroLine2:"خواندن و نقاشی",
    intro:"از قلم و کتابچه برای مکتب تا رنگ و برس برای نقاشی.",
    browse:"دیدن محصولات",
    search:"جستجوی محصول", filters:"دسته‌بندی محصولات",
    total:"مجموع", close:"بستن سبد خرید", theme:"حالت تاریک", add:"افزودن",
    noMatches:"محصولی با این مشخصات پیدا نشد.", emptyCart:"سبد خرید خالی است.",
    image:"کتابچه، مدادهای رنگه و وسایل نقاشی",
    categories:{"همه":"همه","قلم":"قلم","کتابچه":"کتابچه","کتاب":"کتاب","نقاشی":"وسایل نقاشی"},
    addItem:name => `افزودن ${name} به سبد`,
    less:name => `کم کردن تعداد ${name}`, more:name => `زیاد کردن تعداد ${name}`
  },
  en: {
    home:"Home", backToTop:"Back to top", navigation:"Site navigation", footerNavigation:"Footer navigation",
    products:"Products", cart:"Cart", shop:"Stationery shop",
    heroLine1:"For writing,", heroLine2:"reading and drawing",
    intro:"From pens and notebooks for school to paint and brushes for your next artwork.",
    browse:"Browse products",
    search:"Search products", filters:"Product categories",
    total:"Total", close:"Close cart", theme:"Dark mode", add:"Add",
    noMatches:"No matching products.", emptyCart:"Your cart is empty.",
    image:"Notebooks, colored pencils and art supplies",
    categories:{"همه":"All","قلم":"Pens","کتابچه":"Notebooks","کتاب":"Books","نقاشی":"Art supplies"},
    addItem:name => `Add ${name} to cart`,
    less:name => `Decrease quantity of ${name}`, more:name => `Increase quantity of ${name}`
  }
};

function formatNumber(number) {
  return number.toLocaleString(language === "en" ? "en" : "fa-AF");
}

function productName(product) {
  return language === "en" ? product.english : product.name;
}

function normalizeSearch(value) {
  return value.trim().toLowerCase().replaceAll("ي","ی").replaceAll("ك","ک").replaceAll("‌"," ");
}

function price(amount) {
  return formatNumber(amount) + (language === "en" ? " AFN" : " افغانی");
}

function showProducts() {
  const query = normalizeSearch(search.value);
  grid.innerHTML = "";
  products.forEach((product, index) => {
    if (category !== "همه" && product.category !== category) return;
    if (!normalizeSearch(productName(product)).includes(query)) return;
    grid.insertAdjacentHTML("beforeend", `<article class="card">
      <div class="product-image" style="--color:${product.color}" aria-hidden="true">${product.icon}</div>
      <div class="card-info"><span class="category">${copy[language].categories[product.category]}</span><h3>${productName(product)}</h3>
      <div class="card-bottom"><strong>${price(product.price)}</strong>
      <button class="add" data-index="${index}" aria-label="${copy[language].addItem(productName(product))}">${copy[language].add}</button></div></div>
    </article>`);
  });
  if (!grid.children.length) grid.innerHTML = `<p class="empty">${copy[language].noMatches}</p>`;
}

function showCart() {
  const focused = document.activeElement;
  const index = focused.dataset.index;
  const change = focused.dataset.change;
  let quantity = 0;
  let amount = 0;
  items.innerHTML = "";
  cart.forEach((number, productIndex) => {
    if (!number) return;
    const product = products[productIndex];
    quantity += number;
    amount += number * product.price;
    items.insertAdjacentHTML("beforeend", `<div class="cart-row">
      <div><strong>${productName(product)}</strong><div>${price(number * product.price)}</div></div>
      <div class="quantity"><button data-index="${productIndex}" data-change="-1" aria-label="${copy[language].less(productName(product))}">−</button>
      <span>${formatNumber(number)}</span><button data-index="${productIndex}" data-change="1" aria-label="${copy[language].more(productName(product))}">+</button></div></div>`);
  });
  if (!quantity) items.innerHTML = `<p>${copy[language].emptyCart}</p>`;
  count.textContent = formatNumber(quantity);
  total.textContent = price(amount);
  if (change && dialog.open) {
    const next = items.querySelector(`[data-index="${index}"][data-change="${change}"]`) || document.querySelector("#close-cart");
    next.focus();
  }
}

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters [aria-pressed=true]").setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    category = button.dataset.category;
    showProducts();
  });
});
search.addEventListener("input", showProducts);
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  cart[Number(button.dataset.index)]++;
  showCart();
});
items.addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  cart[Number(button.dataset.index)] += Number(button.dataset.change);
  showCart();
});
document.querySelector("#open-cart").addEventListener("click", () => dialog.showModal());
document.querySelector("#close-cart").addEventListener("click", () => dialog.close());

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

applyTheme(document.documentElement.dataset.theme || "light");
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("qalamrang-theme", theme);
  } catch {}
});


const languageToggle = document.querySelector("#language-toggle");

function applyLanguage() {
  const english = language === "en";
  const labels = copy[language];
  const brand = english ? "Qalamestan" : "قلمستان";
  const secondary = document.querySelector("#brand-secondary");
  document.documentElement.lang = english ? "en" : "fa-AF";
  document.documentElement.dir = english ? "ltr" : "rtl";
  document.title = brand + " | " + labels.shop;
  document.querySelector("#brand-main").textContent = brand;
  document.querySelector("#footer-brand").textContent = brand;
  secondary.textContent = english ? "قلمستان" : "Qalamestan";
  secondary.lang = english ? "fa-AF" : "en";
  secondary.dir = english ? "rtl" : "ltr";

  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = labels[element.dataset.copy];
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    element.setAttribute("aria-label", labels[element.dataset.label]);
  });
  document.querySelectorAll(".filters button").forEach(button => {
    button.textContent = labels.categories[button.dataset.category];
  });

  languageToggle.textContent = english ? "فارسی" : "English";
  languageToggle.lang = english ? "fa-AF" : "en";
  search.placeholder = labels.search;
  search.setAttribute("aria-label", labels.search);
  document.querySelector(".filters").setAttribute("aria-label", labels.filters);
  document.querySelector(".hero-image").setAttribute("aria-label", labels.image);
  document.querySelector("#close-cart").setAttribute("aria-label", labels.close);
  themeToggle.setAttribute("aria-label", labels.theme);
  showProducts();
  showCart();
}

languageToggle.addEventListener("click", () => {
  language = language === "en" ? "fa" : "en";
  search.value = "";
  applyLanguage();
  try {
    localStorage.setItem("qalamestan-language", language);
  } catch {}
});

applyLanguage();
