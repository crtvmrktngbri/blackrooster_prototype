{
const $ = s => document.querySelector(s);
const FB = "https://www.facebook.com/blackroosterinc";

/* ---------- mga litrato ---------- */
const pic = (r, lazy = true) => { const p = PHOTOS[r.id]; return p ? `<img class="photo" src="${p.src}" alt=""${lazy ? ' loading="lazy"' : ""}>` : `<img class="nophoto" src="assets/shield.png" alt="">`; };
const safe = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/(\w)-(?=\w)/g, "$1\u2011");

const action = r => r.type === "video" ? (r.video ? "Panoorin" : "I-preview") : r.type === "tool" ? "Gamitin" : r.type === "poster" ? "Buksan at i-print" : "Basahin";
const kind = r => `<span class="kind">${TYPES[r.type]}${r.isNew ? '<span class="new">New</span>' : ""}</span>`;
const card = (r, cls = "card") => `<a class="${cls}" href="#/${r.id}">
  <span class="cover">${pic(r)}${r.type === "video" && !r.video ? '<span class="soon">Coming soon</span>' : ""}</span>
  <span class="txt">${kind(r)}<h3>${safe(r.title)}</h3><p>${safe(r.intro)}</p><span class="go">${action(r)}</span></span></a>`;

/* ---------- library ---------- */
$("#featuredList").innerHTML = RESOURCES.filter(r => r.featured).map(r => card(r, "feat")).join("");
const state = { type: "all", stage: "all", q: "" };
const typeList = [["all", "All"], ...Object.entries(TYPES)];
$("#types").innerHTML = typeList.map(([k, v]) => `<button type="button" data-t="${k}">${v}</button>`).join("");
$("#stage").innerHTML = [["all", "All stages"], ...Object.entries(STAGES)].map(([k, v]) => `<option value="${k}">${v}</option>`).join("");

const haystack = r => [r.title, r.intro, TYPES[r.type], STAGES[r.stage] || "", JSON.stringify(r.body || "")].join(" ").toLowerCase();
function draw() {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = RESOURCES.filter(r =>
    (state.type === "all" || r.type === state.type) &&
    (state.stage === "all" || r.stage === state.stage || r.stage === "lahat") &&
    words.every(w => haystack(r).includes(w)));
  $("#grid").innerHTML = list.map(r => card(r)).join("");
  $("#count").textContent = `${list.length} ${list.length === 1 ? "resource" : "resources"}`;
  $("#empty").hidden = list.length > 0;
  document.querySelectorAll("#types button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === state.type));
}
function setType(t) { state.type = t; draw(); }
$("#types").onclick = e => { const b = e.target.closest("button"); if (b) setType(b.dataset.t); };
$("#stage").onchange = e => { state.stage = e.target.value; draw(); };
$("#q").oninput = e => { state.q = e.target.value; draw(); };
$("#reset").onclick = () => { state.q = ""; state.stage = "all"; $("#q").value = ""; $("#stage").value = "all"; setType("all"); };

/* ---------- calculators ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const peso = n => "₱" + n.toLocaleString("en-PH", { maximumFractionDigits: 0 });
const pct = n => n.toFixed(1) + "%";
const result = (big, label, rows) => `<b>${big}</b>${label}<ul>${rows.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("")}</ul>`;
const num = (l, n, v, step = 1) => `<label class="field">${l}<input type="number" inputmode="decimal" min="0" step="${step}" name="${n}" value="${v}"></label>`;
const TOOLS = {
  hatch: {
    form: () => `<label class="field">Date ng pagsalang<input type="date" name="d" value="${iso(new Date())}"></label>`,
    run: f => {
      const p = f.d.value.split("-").map(Number);
      if (p.length < 3 || !p[0]) return "Pumili ng date.";
      const day = n => new Date(p[0], p[1] - 1, p[2] + n).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
      return result(day(21), "expected hatch date (day 21)", [["First candling (day 7)", day(7)], ["Second candling (day 14)", day(14)], ["Stop turning (day 18)", day(18)]]);
    }
  },
  rate: {
    form: () => num("Eggs na isinalang", "s", 100) + num("Fertile", "f", 88) + num("Napisa", "h", 74),
    run: f => {
      const s = +f.s.value, t = +f.f.value, h = +f.h.value;
      if (!s || !t) return "I-enter ang bilang ng isinalang at fertile.";
      if (t > s || h > t) return "I-check ang numbers: hindi puwedeng mas marami ang fertile kaysa isinalang, o ang napisa kaysa fertile.";
      return result(pct(h / s * 100), "hatch rate ng lahat ng isinalang", [["Fertility (breeder at storage)", pct(t / s * 100)], ["Hatch of fertile (incubator)", pct(h / t * 100)]]);
    }
  },
  feed: {
    form: () => num("Bilang ng manok", "n", 20) + num("Grams per manok, per day", "g", 100) + num("Kilos per sako", "k", 25) + num("Price per sako (₱)", "p", 1000),
    run: f => {
      const n = +f.n.value, g = +f.g.value, k = +f.k.value, p = +f.p.value, kg = n * g / 1000;
      if (!kg || !k) return "I-fill up ang bilang, grams at kilos.";
      return result(peso(kg * 30 / k * p), "feeds sa loob ng 30 days", [["Feeds per day", kg.toFixed(1) + " kg"], ["Itatagal ng isang sako", (k / kg).toFixed(1) + " days"], ["Cost per manok, per day", "₱" + (p / k * g / 1000).toFixed(2)]]);
    }
  }
};
const toolBox = (r, head = true) => `<form class="tool" data-tool="${r.tool}">${head ? `<h3>${r.title}</h3><p>${r.intro}</p>` : ""}${TOOLS[r.tool].form()}<div class="out" aria-live="polite"></div></form>`;
function startTools(root) {
  root.querySelectorAll("form[data-tool]").forEach(f => {
    const go = () => { f.querySelector(".out").innerHTML = TOOLS[f.dataset.tool].run(f.elements); };
    f.oninput = go; f.onsubmit = e => e.preventDefault(); go();
  });
}
$("#toolGrid").innerHTML = RESOURCES.filter(r => r.type === "tool").map(r => toolBox(r)).join("");
startTools($("#toolGrid"));

/* ---------- life stages ---------- */
$("#stageGrid").innerHTML = LIFE.map(l => `<a class="stage-card" href="#/${l.id}"><img src="${PHOTOS[l.photo].src}" alt="" loading="lazy"><span class="stage-txt"><h3>${safe(l.title)}</h3><span>${safe(l.age)}</span></span></a>`).join("");
const points = list => `<ul>${list.map(x => `<li>${safe(x)}</li>`).join("")}</ul>`;
function readStage(l) {
  const m = MODULES.find(x => x.id === l.module), rel = RESOURCES.filter(r => r.stage === l.stage);
  $("#pageRead").innerHTML = `<header class="read-head"><div class="read-title">
      <a class="back" href="#stages">Back to Life Stages</a><div><span class="kind">${safe(l.age)}</span></div><h1>${safe(l.title)}</h1><p>${safe(l.intro)}</p></div><div class="read-photo"><img class="photo" src="${PHOTOS[l.photo].src}" alt=""></div></header>
    <nav class="stage-nav" aria-label="Life stages">${LIFE.map(x => `<a href="#/${x.id}"${x === l ? ' aria-current="page"' : ""}>${safe(x.title)}</a>`).join("")}</nav>
    <p class="goal"><b>Goal:</b> ${safe(l.goal)}</p>
    ${l.blocks.map(([t, p, d, list]) => `<section class="split"><img src="${PHOTOS[p].src}" alt="" loading="lazy"><div><h2>${safe(t)}</h2><p>${safe(d)}</p>${points(list)}</div></section>`).join("")}
    <section class="stage-check"><div><h2>Daily checklist</h2>${points(l.daily)}</div><div><h2>Bantayan ito</h2>${points(l.watch)}</div></section>
    <section class="stage-more"><div class="edu-link"><div><h2>Gusto mo pang matuto?</h2><p>NGZSA ${safe(moduleNo(m))}: ${safe(m.title)}</p></div><a class="btn" href="#/${m.id}">Tingnan ang module</a></div>
      <h2>Resources para sa stage na ito</h2><div class="grid">${rel.map(r => card(r)).join("")}</div></section>`;
}

/* ---------- products ---------- */
const productPic = p => `assets/products/${p.id.slice(2)}.jpg`;
const productCard = p => `<a class="product" href="#/${p.id}"><img src="${productPic(p)}" alt="" width="660" height="880" loading="lazy"><span class="product-txt"><span class="kind">${safe(PRODUCT_CATS[p.cat])}</span><h3>${safe(p.title)}</h3><span>${safe(p.tag)}</span></span></a>`;
$("#productCats").innerHTML = [["all", "All"], ...Object.entries(PRODUCT_CATS)].map(([k, v]) => `<button type="button" data-c="${k}">${v}</button>`).join("");
function drawProducts(c) {
  $("#productGrid").innerHTML = PRODUCTS.filter(p => c === "all" || p.cat === c).map(productCard).join("");
  document.querySelectorAll("#productCats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c));
}
$("#productCats").onclick = e => { const b = e.target.closest("button"); if (b) drawProducts(b.dataset.c); };
drawProducts("all");
function readProduct(p) {
  const more = [...PRODUCTS.filter(x => x !== p && x.cat === p.cat), ...PRODUCTS.filter(x => x.cat !== p.cat)].slice(0, 4);
  $("#pageRead").innerHTML = `<div class="product-page"><img src="${productPic(p)}" alt="${safe(p.title)}" width="660" height="880"><div>
      <a class="back" href="#products">Back to Products</a><div><span class="kind">${safe(PRODUCT_CATS[p.cat])}</span></div><h1>${safe(p.title)}</h1><p class="product-tag">${safe(p.tag)}${p.size ? `, ${safe(p.size)}` : ""}</p>
      <p>${safe(p.intro)}</p>${points(p.points)}
      <a class="btn" href="#contact">Magtanong o umorder</a>
      ${p.cat === "gear" ? "" : '<p class="product-note">Sundin ang directions at dosage sa label. Hindi ito gamot o kapalit ng advice ng vet.</p>'}</div></div>
    <section class="product-more"><h2>Iba pang products</h2><div class="product-grid">${more.map(productCard).join("")}</div></section>`;
}

/* ---------- academy ---------- */
$("#acCount").textContent = `${MODULES.length} modules, ${MODULES.reduce((n, m) => n + m.pages, 0)} pages`;
const moduleNo = m => m.no === "Intro" ? "Intro" : "Module " + m.no;
const lockIcon = '<svg class="lock-icon" viewBox="0 0 16 18" aria-hidden="true"><path d="M4 8V5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M1 8h14v10H1z" fill="currentColor"/></svg>';
$("#modules").innerHTML = MODULES.map(m => `<a href="#/${m.id}"><span class="no">${m.no}</span><span class="what"><h3>${safe(m.title)}</h3><span>${safe(m.intro)}</span></span><span class="pp">${m.pages} pages</span><span class="tagged ${m.file ? "free" : ""}">${m.file ? "Free" : "Subscriber"}</span></a>`).join("");

$("#subBox").innerHTML = !SUBSCRIBE_URL ? `<h3>Paano mag-subscribe</h3><p>I-send ang name at Gmail mo sa Black Rooster team gamit ang <a href="#contact">button sa pinakababa</a> ng page na ito. Ia-activate namin ang access mo.</p>` : `
  <form id="subForm">
    <label class="field">Name<input name="name" autocomplete="name" maxlength="80" required></label>
    <label class="field">Email (Gmail o Google account)<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
    <label class="field">Contact number (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
    <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <label class="check"><input type="checkbox" name="consent" required><span>Pumapayag ako na gamitin ng Black Rooster ang info na ito para sa subscription ko.</span></label>
    <button class="btn dark">I-send ang request</button>
    <p class="status" role="status"></p>
  </form>
  <details><summary>Subscriber na ako, i-resend ang link</summary>
    <form id="linkForm">
      <label class="field">Subscription email<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
      <button class="btn ghost">I-send ang link</button>
      <p class="status" role="status"></p>
    </form>
  </details>`;
function sendForm(form, action, done) {
  if (!form) return;
  form.onsubmit = async e => {
    e.preventDefault();
    const button = form.querySelector("button"), status = form.querySelector(".status");
    button.disabled = true; status.textContent = "Sending...";
    try {
      // text/plain para hindi na kailangan ng CORS preflight, na hindi sinusuportahan ng Apps Script
      const res = await fetch(SUBSCRIBE_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action, ...Object.fromEntries(new FormData(form)) }) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error);
      form.reset(); status.textContent = done;
    } catch (err) {
      status.textContent = err.message === "invalid" ? "I-check ang name at email, then try ulit." : "Hindi na-send. Try ulit, o i-message ang Facebook page namin.";
    }
    button.disabled = false;
  };
}
sendForm($("#subForm"), "subscribe", "Na-receive na namin ang request mo. Hintayin ang email from Black Rooster.");
sendForm($("#linkForm"), "links", "Kung active ang subscription ng email na iyan, mare-receive mo ang link sa inbox mo.");

function readModule(m) {
  $("#pageRead").innerHTML = `<header class="read-head plain"><div class="read-title book-head"><img src="${m.cover}" alt="Cover ng ${safe(m.title)}" width="440" height="660"><div>
      <a class="back" href="#academy">Back to Education</a><div><span class="kind">${safe(moduleNo(m))}, PDF, ${m.pages} pages, ${m.mb} MB</span></div><h1>${safe(m.title)}</h1><p>${safe(m.intro)}</p>
      ${m.file ? `<a class="btn" href="${encodeURI(m.file)}" target="_blank" rel="noopener">Basahin ang PDF</a>` : `<a class="btn" href="#subscribe">${lockIcon}Mag-subscribe para mabasa</a>`}</div></div></header>
    <div class="read-body"><section><h2>Ano ang nasa module na ito</h2><ul>${m.topics.map(t => `<li>${safe(t)}</li>`).join("")}</ul></section>
      ${m.file ? "" : `<p class="note">Subscriber ka na? Buksan ang link na sinend namin sa email mo.</p>`}
    </div>`;
}

/* ---------- babasahin ---------- */
function read(r) {
  const poster = r.type === "poster", tag = poster ? "ol" : "ul";
  const body = (r.body || []).map(([h, b]) => `<section><h2>${safe(h)}</h2>${Array.isArray(b) ? `<${tag}>${b.map(x => `<li>${safe(x)}</li>`).join("")}</${tag}>` : `<p>${safe(b)}</p>`}</section>`).join("");
  const soon = r.type === "video" && !r.video;
  const button = r.type === "tool" ? "" :
    r.type === "video" ? `<a class="btn dark" href="${encodeURI(r.video || FB)}" target="_blank" rel="noopener">${soon ? "I-follow kami sa Facebook" : "Panoorin ang video"}</a>` :
    r.file ? `<a class="btn dark" href="${encodeURI(r.file)}" download>I-download ang PDF</a>` :
    `<button class="btn dark" id="print">I-print o i-save as PDF</button>`;
  const rel = RESOURCES.filter(x => x !== r && (x.stage === r.stage || x.type === r.type)).slice(0, 3);
  $("#pageRead").innerHTML = `<header class="read-head"><div class="read-title">
      <a class="back" href="#library">Back to library</a><div>${kind(r)}</div><h1>${safe(r.title)}</h1><p>${safe(r.intro)}</p></div><div class="read-photo">${pic(r, false)}</div></header>
    <div class="read-body ${poster ? "poster" : ""}">
      ${soon ? '<p class="note">Ginagawa pa ang video na ito. I-follow ang Facebook page namin para mauna kang makapanood.</p>' : ""}
      ${r.tool ? toolBox(r, false) : ""}${body}
      <div class="no-print">${button}</div>
      <div class="rel"><h2>Related resources</h2><div class="grid">${rel.map(x => card(x)).join("")}</div></div>
    </div>`;
  startTools($("#pageRead"));
  const p = $("#print"); if (p) p.onclick = () => window.print();
}
function credits() {
  $("#pageRead").innerHTML = `<header class="read-head plain"><div class="read-title"><a class="back" href="#library">Back to library</a><h1>Photo credits</h1><p>Free to use ang mga photo na ito. Na-resize at na-crop ang ilan.</p></div></header>
    <div class="read-body"><ul class="credits">${Object.entries(PHOTOS).filter(([, p]) => p.page).map(([id, p]) => `<li><img src="${p.src}" alt="" loading="lazy"><span>${safe((RESOURCES.find(r => r.id === id) || { title: id === "hero" ? "Hero" : "Contact" }).title)}<br>${safe(p.by || "Walang nakalagay na name")}, ${p.licUrl ? `<a href="${encodeURI(p.licUrl)}" target="_blank" rel="noopener">${safe(p.lic)}</a>` : safe(p.lic)}, <a href="${encodeURI(decodeURI(p.page))}" target="_blank" rel="noopener">source</a></span></li>`).join("")}</ul></div>`;
}
let wasReading = false;
function route() {
  const m = location.hash.match(/^#\/(.+)/);
  const r = m && (m[1] === "credits" ? { credits: true, title: "Photo credits" } : [...RESOURCES, ...MODULES, ...LIFE, ...PRODUCTS].find(x => x.id === m[1]));
  $("#pageHome").hidden = !!r; $("#pageRead").hidden = !r;
  document.title = r ? `${r.title} | Black Rooster` : "Black Rooster Learning Center";
  closeMenu();
  if (r) { r.credits ? credits() : MODULES.includes(r) ? readModule(r) : LIFE.includes(r) ? readStage(r) : PRODUCTS.includes(r) ? readProduct(r) : read(r); scrollTo({ top: 0, behavior: "instant" }); }
  else if (wasReading) { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); (t || document.body).scrollIntoView({ behavior: "instant" }); }
  wasReading = !!r;
}

/* ---------- menu at footer ---------- */
function closeMenu() { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
$("#menuBtn").onclick = () => $("#menuBtn").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = closeMenu;
$("#footNav").innerHTML = Object.entries(TYPES).map(([k, v]) => `<a href="#library" data-t="${k}">${v}</a>`).join("") + `<a href="${FB}" target="_blank" rel="noopener">Facebook</a><a href="#/credits">Photo credits</a>`;
$("#footNav").onclick = e => { const a = e.target.closest("[data-t]"); if (a) setType(a.dataset.t); };
$("#yr").textContent = new Date().getFullYear();

draw();
addEventListener("hashchange", route);
route();
}
