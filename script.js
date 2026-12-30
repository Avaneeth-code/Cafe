"use strict";

// ---- Edit your menu and prices here ----
const SHOP = { name: "COZY Cafe", address: "Aluva 683501" };
const GST_RATE = 0.05;
const MENU = [
  { id: "coffee",  name: "Filter Coffee",     price: 90,  cat: "Drinks",   art: "coffee",  bg: "coffee",  desc: "South Indian coffee, served hot." },
  { id: "dosa",    name: "Masala Dosa",       price: 140, cat: "Food",     art: "dosa",    bg: "dosa",    desc: "Crisp dosa with spiced potato and chutney." },
  { id: "brownie", name: "Chocolate Brownie", price: 110, cat: "Desserts", art: "brownie", bg: "brownie", desc: "A rich, fudgy chocolate square." },
];
const DISHES = [["Masala Dosa", 140], ["Plain Dosa", 100], ["Idli", 80]];
const CURRIES = [["Sambar", 20], ["Vegetable Curry", 40], ["Paneer Curry", 60]];

// ---- State ----
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + n.toFixed(2);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
let cart = [];            // { id, name, price, qty }
let filter = "All";
let donation = 0;
let payment = "Cash";
let pick = { dish: 0, curry: 0 };
let bill = null;

function totals() {
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const gst = Math.round(subtotal * GST_RATE * 100) / 100;
  const gift = cart.length ? donation : 0;
  return { subtotal, gst, donation: gift, total: subtotal + gst + gift };
}

function addToCart(id, name, price) {
  const line = cart.find((l) => l.id === id);
  if (line) line.qty++;
  else cart.push({ id, name, price, qty: 1 });
  renderOrder();
}

// ---- Rendering ----
function chips(el, options, selected, attr) {
  el.innerHTML = options.map(([value, label]) =>
    `<button type="button" class="chip ${value === selected ? "active" : ""}" data-${attr}="${value}" aria-pressed="${value === selected}">${label}</button>`
  ).join("");
}

function renderMenu() {
  chips($("filters"), ["All", "Food", "Drinks", "Desserts"].map((c) => [c, c]), filter, "filter");
  $("grid").innerHTML = MENU.filter((m) => filter === "All" || m.cat === filter).map((m) => `
    <article class="item card">
      <div class="art ${m.bg}"><svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><use href="#art-${m.art}"/></svg></div>
      <div class="item-body">
        <h3>${m.name}</h3><p>${m.desc}</p>
        <div class="item-foot"><span>₹${m.price}</span><button type="button" class="btn gold" data-add="${m.id}">＋ Add</button></div>
      </div>
    </article>`).join("");
}

function renderChoices() {
  const draw = (el, list, key, prefix) => {
    el.innerHTML = list.map(([name, price], i) => `
      <label class="option"><input type="radio" name="${key}" value="${i}" ${pick[key] === i ? "checked" : ""}>
      <span>${name}</span><span>${prefix}₹${price}</span></label>`).join("");
  };
  draw($("dishes"), DISHES, "dish", "");
  draw($("curries"), CURRIES, "curry", "+");
  renderCombo();
}

function combo() {
  const d = DISHES[pick.dish], c = CURRIES[pick.curry];
  if (!d) return null;
  return { id: `combo-${pick.dish}-${pick.curry ?? "x"}`, name: c ? `${d[0]} + ${c[0]}` : d[0], price: d[1] + (c ? c[1] : 0) };
}

function renderCombo() {
  const c = combo();
  $("comboName").textContent = c ? c.name : "Choose a dish";
  $("comboPrice").textContent = money(c ? c.price : 0);
  $("addCombo").disabled = !c;
}

function renderOrder() {
  $("lines").innerHTML = cart.length ? cart.map((l) => `
    <div class="line">
      <div>${l.name}<small>${money(l.price * l.qty)}</small></div>
      <div class="qty">
        <button type="button" data-step="-1" data-id="${l.id}" aria-label="Remove one ${l.name}">−</button>
        <span>${l.qty}</span>
        <button type="button" data-step="1" data-id="${l.id}" aria-label="Add one ${l.name}">+</button>
      </div>
    </div>`).join("") : `<p class="empty">No items yet. Add something from the menu to start a bill.</p>`;

  const t = totals();
  for (const key of ["subtotal", "gst", "donation", "total"]) $(key).textContent = money(t[key]);
  $("generate").disabled = $("clearOrder").disabled = !cart.length;
}

function renderExtras() {
  const custom = $("otherDonation").value !== "";
  chips($("donations"), [[0, "None"], [10, "₹10"], [20, "₹20"], [50, "₹50"]], custom ? null : donation, "donation");
  chips($("payments"), [["Cash", "💵 Cash"], ["UPI", "📱 UPI"], ["Card", "💳 Card"]], payment, "pay");
}

function renderBill() {
  const b = bill;
  const who = [b.name, b.phone].filter(Boolean).map(esc).join(" · ");
  $("receipt").innerHTML = `
    <header>
      <span class="logo"><svg class="i"><use href="#i-cup"/></svg></span>
      <h2>${SHOP.name}</h2>
      <p class="muted">${SHOP.address}<br>Bill #${b.number} · ${b.date}${who ? "<br>" + who : ""}</p>
    </header>
    <table>
      <thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead>
      <tbody>${b.lines.map((l) => `<tr><td>${l.name}</td><td>${l.qty}</td><td>${money(l.price * l.qty)}</td></tr>`).join("")}</tbody>
    </table>
    <dl class="totals">
      <div><dt>Subtotal</dt><dd>${money(b.subtotal)}</dd></div>
      <div><dt>GST (${GST_RATE * 100}%)</dt><dd>${money(b.gst)}</dd></div>
      <div><dt>Donation</dt><dd>${money(b.donation)}</dd></div>
      <div class="grand"><dt>Total</dt><dd>${money(b.total)}</dd></div>
    </dl>
    <p class="pay"><span>Payment method</span><b>${b.payment}</b></p>`;
}

// ---- PDF: draw the bill on a canvas, then wrap the image in a one-page PDF ----
function downloadPdf() {
  const b = bill, W = 1000, H = 640 + b.lines.length * 50;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#172b27";
  let y = 90;
  const text = (s, x, align = "left", size = 28, weight = 400) => {
    g.font = `${weight} ${size}px Outfit, sans-serif`; g.textAlign = align; g.fillText(s, x, y);
  };
  const row = (left, right, size, weight) => { text(left, 80, "left", size, weight); text(right, 920, "right", size, weight); y += 50; };
  const rule = () => { g.fillRect(80, y - 30, 840, 2); y += 20; };

  text(SHOP.name, 500, "center", 52, 800); y += 48;
  text(SHOP.address, 500, "center"); y += 40;
  text(`Bill #${b.number} · ${b.date}`, 500, "center", 24); y += 36;
  text([b.name, b.phone].filter(Boolean).join(" · "), 500, "center", 24); y += 60;
  rule();
  text("Item", 80, "left", 24, 600); text("Qty", 660, "center", 24, 600); text("Amount", 920, "right", 24, 600); y += 50;
  for (const l of b.lines) { text(l.name, 80); text(String(l.qty), 660, "center"); text(money(l.price * l.qty), 920, "right"); y += 50; }
  rule();
  row("Subtotal", money(b.subtotal));
  row(`GST (${GST_RATE * 100}%)`, money(b.gst));
  row("Donation", money(b.donation));
  row("Total", money(b.total), 40, 800);
  row("Payment method", b.payment);

  const jpg = atob(canvas.toDataURL("image/jpeg", 0.95).split(",")[1]);
  const pw = 420, ph = Math.round(pw * H / W);
  const draw = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  const objects = [
    "<</Type/Catalog/Pages 2 0 R>>",
    "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>`,
    `<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`,
    `<</Length ${draw.length}>>\nstream\n${draw}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => { const at = pdf.length; pdf += `${i + 1} 0 obj\n${body}\nendobj\n`; return at; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n` +
    offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("") +
    `trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;

  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([Uint8Array.from(pdf, (c) => c.charCodeAt(0))], { type: "application/pdf" }));
  link.download = `cozy-cafe-bill-${b.number}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// ---- Navigation (#home, #menu, #customise, #bill) ----
function route() {
  let page = location.hash.slice(1) || "home";
  if (!["home", "menu", "customise", "bill"].includes(page) || (page === "bill" && !bill)) page = "home";
  document.querySelectorAll("[data-view]").forEach((el) => el.hidden = !el.dataset.view.split(" ").includes(page));
  $("workspace").hidden = page === "bill";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
  if (page === "menu") $("menuView").scrollIntoView();
  else window.scrollTo(0, 0);
}

// ---- Events ----
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const d = btn.dataset;
  if (d.filter) { filter = d.filter; renderMenu(); }
  if (d.add) { const m = MENU.find((x) => x.id === d.add); addToCart(m.id, m.name, m.price); }
  if (d.donation !== undefined) { donation = Number(d.donation); $("otherDonation").value = ""; renderExtras(); renderOrder(); }
  if (d.pay) { payment = d.pay; renderExtras(); }
  if (d.step) {
    const line = cart.find((l) => l.id === d.id);
    line.qty += Number(d.step);
    cart = cart.filter((l) => l.qty > 0);
    renderOrder();
  }
});

document.querySelector(".builder").addEventListener("change", (e) => { pick[e.target.name] = Number(e.target.value); renderCombo(); });
$("clearPick").addEventListener("click", () => { pick = { dish: null, curry: null }; renderChoices(); });
$("addCombo").addEventListener("click", () => { const c = combo(); if (c) addToCart(c.id, c.name, c.price); });
$("otherDonation").addEventListener("input", (e) => { donation = Math.max(0, Number(e.target.value) || 0); renderExtras(); renderOrder(); });

function reset() {
  cart = []; donation = 0; payment = "Cash"; bill = null;
  for (const id of ["custName", "custPhone", "otherDonation"]) $(id).value = "";
  renderExtras(); renderOrder();
}
$("clearOrder").addEventListener("click", reset);
$("newOrder").addEventListener("click", () => { reset(); location.hash = "menu"; });

$("generate").addEventListener("click", () => {
  bill = {
    ...totals(),
    lines: cart.map((l) => ({ ...l })),
    payment,
    name: $("custName").value.trim(),
    phone: $("custPhone").value.trim(),
    number: String(Date.now()).slice(-6),
    date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
  };
  renderBill();
  location.hash = "bill";
});
$("print").addEventListener("click", () => window.print());
$("pdf").addEventListener("click", downloadPdf);

$("theme").addEventListener("click", () => {
  const evening = document.documentElement.dataset.theme !== "evening";
  document.documentElement.dataset.theme = evening ? "evening" : "";
  $("theme").setAttribute("aria-pressed", evening);
});

window.addEventListener("hashchange", route);
renderMenu();
renderChoices();
renderExtras();
renderOrder();
route();
