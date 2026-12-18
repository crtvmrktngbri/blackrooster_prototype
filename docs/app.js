{
const $ = s => document.querySelector(s);
const FB = "https://www.facebook.com/blackroosterinc";

/* ---------- mga litrato ---------- */
const pic = (r, lazy = true) => { const p = PHOTOS[r.id]; return p ? `<img class="photo" src="${p.src}" alt=""${lazy ? ' loading="lazy"' : ""}>` : `<img class="nophoto" src="assets/shield.png" alt="">`; };
const safe = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/(\w)-(?=\w)/g, "$1\u2011");

const action = r => r.type === "video" ? (r.video ? "Panoorin" : "Tingnan ang laman") : r.type === "tool" ? "Gamitin" : r.type === "poster" ? "Buksan at i-print" : "Basahin";
const kind = r => `<span class="kind">${TYPES[r.type]}${r.isNew ? '<span class="new">Bago</span>' : ""}</span>`;
const card = (r, cls = "card") => `<a class="${cls}" href="#/${r.id}">
  <span class="cover">${pic(r)}${r.type === "video" && !r.video ? '<span class="soon">Malapit na</span>' : ""}</span>
  <span class="txt">${kind(r)}<h3>${safe(r.title)}</h3><p>${safe(r.intro)}</p><span class="go">${action(r)}</span></span></a>`;

/* ---------- library ---------- */
$("#featuredList").innerHTML = RESOURCES.filter(r => r.featured).map(r => card(r, "feat")).join("");
const state = { type: "all", stage: "all", q: "" };
const typeList = [["all", "Lahat"], ...Object.entries(TYPES)];
$("#types").innerHTML = typeList.map(([k, v]) => `<button type="button" data-t="${k}">${v}</button>`).join("");
$("#stage").innerHTML = [["all", "Lahat ng yugto"], ...Object.entries(STAGES)].map(([k, v]) => `<option value="${k}">${v}</option>`).join("");

const haystack = r => [r.title, r.intro, TYPES[r.type], STAGES[r.stage] || "", JSON.stringify(r.body || "")].join(" ").toLowerCase();
function draw() {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = RESOURCES.filter(r =>
    (state.type === "all" || r.type === state.type) &&
    (state.stage === "all" || r.stage === state.stage || r.stage === "lahat") &&
    words.every(w => haystack(r).includes(w)));
  $("#grid").innerHTML = list.map(r => card(r)).join("");
  $("#count").textContent = `${list.length} resource`;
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
    form: () => `<label class="field">Petsa ng pagsalang<input type="date" name="d" value="${iso(new Date())}"></label>`,
    run: f => {
      const p = f.d.value.split("-").map(Number);
      if (p.length < 3 || !p[0]) return "Pumili ng petsa.";
      const day = n => new Date(p[0], p[1] - 1, p[2] + n).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
      return result(day(21), "inaasahang pisa (ika-21 araw)", [["Unang candling (ika-7)", day(7)], ["Ikalawang candling (ika-14)", day(14)], ["Itigil ang ikot (ika-18)", day(18)]]);
    }
  },
  rate: {
    form: () => num("Itlog na isinalang", "s", 100) + num("Fertile", "f", 88) + num("Napisa", "h", 74),
    run: f => {
      const s = +f.s.value, t = +f.f.value, h = +f.h.value;
      if (!s || !t) return "Ilagay ang bilang ng isinalang at fertile.";
      if (t > s || h > t) return "Suriin ang bilang: hindi puwedeng mas marami ang fertile kaysa isinalang, o ang napisa kaysa fertile.";
      return result(pct(h / s * 100), "napisa sa lahat ng isinalang", [["Fertility (breeder at imbakan)", pct(t / s * 100)], ["Pisa sa fertile (incubator)", pct(h / t * 100)]]);
    }
  },
  feed: {
    form: () => num("Bilang ng manok", "n", 20) + num("Gramo bawat manok, bawat araw", "g", 100) + num("Kilo bawat sako", "k", 25) + num("Presyo bawat sako (₱)", "p", 1000),
    run: f => {
      const n = +f.n.value, g = +f.g.value, k = +f.k.value, p = +f.p.value, kg = n * g / 1000;
      if (!kg || !k) return "Punan ang bilang, gramo at kilo.";
      return result(peso(kg * 30 / k * p), "pakain sa loob ng 30 araw", [["Pakain bawat araw", kg.toFixed(1) + " kg"], ["Tatagal ang isang sako", (k / kg).toFixed(1) + " araw"], ["Gastos bawat manok, bawat araw", "₱" + (p / k * g / 1000).toFixed(2)]]);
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

/* ---------- academy ---------- */
$("#acCount").textContent = `${MODULES.length} PDF, ${MODULES.reduce((n, m) => n + m.pages, 0)} pahina`;
const moduleNo = m => m.no === "Intro" ? "Intro" : "Module " + m.no;
const pdfIcon = '<svg class="pdf-icon" viewBox="0 0 40 50" aria-hidden="true"><path d="M2 2h25l11 11v35H2z" fill="#fff" stroke="#1b191a" stroke-width="2"/><path d="M27 2v11h11" fill="none" stroke="#1b191a" stroke-width="2"/><path d="M2 25h36v15H2z" fill="#b3261e"/><text x="20" y="36.500" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">PDF</text></svg>';
const lockIcon = '<svg class="lock-icon" viewBox="0 0 16 18" aria-hidden="true"><path d="M4 8V5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M1 8h14v10H1z" fill="currentColor"/></svg>';
const viewer = m => `<div class="viewer-bar"><b>${safe(moduleNo(m))}: ${safe(m.title)}</b><a href="${encodeURI(m.file)}" target="_blank" rel="noopener">Buksan nang buo</a></div><iframe src="${encodeURI(m.file)}#navpanes=0&view=FitH" title="PDF: ${safe(m.title)}" loading="lazy"></iframe>`;
$("#modules").innerHTML = MODULES.map(m => `<a href="#/${m.id}">${pdfIcon}<span class="what"><h3>${safe(moduleNo(m))}: ${safe(m.title)}</h3><span>PDF, ${m.pages} pahina, ${m.mb} MB</span></span><span class="tagged ${m.file ? "free" : ""}">${m.file ? "Basahin" : lockIcon + "Subscriber"}</span></a>`).join("");
$("#viewer").innerHTML = viewer(MODULES.find(m => m.file));

const messageFB = `<a class="btn dark" href="${FB}" target="_blank" rel="noopener">Mag-message sa Facebook</a>`;
$("#subBox").innerHTML = !SUBSCRIBE_URL ? `<h3>Mag-subscribe sa Facebook</h3><p>I-message ang Black Rooster team at ibigay ang pangalan at Gmail mo para ma-activate ang access.</p>${messageFB}` : `
  <form id="subForm">
    <label class="field">Pangalan<input name="name" autocomplete="name" maxlength="80" required></label>
    <label class="field">Email (Gmail o Google account)<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
    <label class="field">Contact number (hindi kailangan)<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
    <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <label class="check"><input type="checkbox" name="consent" required><span>Pumapayag akong gamitin ng Black Rooster ang impormasyong ito para sa subscription ko.</span></label>
    <button class="btn dark">Ipadala ang request</button>
    <p class="status" role="status"></p>
  </form>
  <details><summary>Subscriber na ako, ipadala ulit ang link</summary>
    <form id="linkForm">
      <label class="field">Email ng subscription<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
      <button class="btn ghost">Ipadala ang link</button>
      <p class="status" role="status"></p>
    </form>
  </details>`;
function sendForm(form, action, done) {
  if (!form) return;
  form.onsubmit = async e => {
    e.preventDefault();
    const button = form.querySelector("button"), status = form.querySelector(".status");
    button.disabled = true; status.textContent = "Ipinapadala...";
    try {
      // text/plain para hindi na kailangan ng CORS preflight, na hindi sinusuportahan ng Apps Script
      const res = await fetch(SUBSCRIBE_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action, ...Object.fromEntries(new FormData(form)) }) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error);
      form.reset(); status.textContent = done;
    } catch (err) {
      status.textContent = err.message === "invalid" ? "Suriin ang pangalan at email, saka subukan ulit." : "Hindi naipadala. Subukan ulit, o mag-message sa aming Facebook page.";
    }
    button.disabled = false;
  };
}
sendForm($("#subForm"), "subscribe", "Natanggap na ang request mo. Hintayin ang email mula sa Black Rooster.");
sendForm($("#linkForm"), "links", "Kung active ang subscription ng email na iyan, darating ang link sa inbox mo.");

function readModule(m) {
  $("#pageRead").innerHTML = `<header class="read-head plain"><div class="read-title">
      <a class="back" href="#academy">Bumalik sa NGZSA</a><div><span class="kind">${safe(moduleNo(m))}, PDF, ${m.pages} pahina, ${m.mb} MB</span></div><h1>${safe(m.title)}</h1><p>${safe(m.intro)}</p></div></header>
    <div class="read-body module">
      ${m.file ? `<a class="btn dark open-pdf" href="${encodeURI(m.file)}" target="_blank" rel="noopener">Buksan ang PDF</a><div class="viewer">${viewer(m)}</div>` : `<div class="locked">${lockIcon}<h2>Naka-lock ang PDF na ito</h2><p>Mag-subscribe para mabasa ang buong ${m.pages} pahina. Kung subscriber ka na, buksan ang link na ipinadala sa email mo.</p><a class="btn" href="#subscribe">Mag-subscribe</a></div>`}
      <section><h2>Laman ng PDF</h2><ul>${m.topics.map(t => `<li>${safe(t)}</li>`).join("")}</ul></section>
    </div>`;
}

/* ---------- babasahin ---------- */
function read(r) {
  const poster = r.type === "poster", tag = poster ? "ol" : "ul";
  const body = (r.body || []).map(([h, b]) => `<section><h2>${safe(h)}</h2>${Array.isArray(b) ? `<${tag}>${b.map(x => `<li>${safe(x)}</li>`).join("")}</${tag}>` : `<p>${safe(b)}</p>`}</section>`).join("");
  const soon = r.type === "video" && !r.video;
  const button = r.type === "tool" ? "" :
    r.type === "video" ? `<a class="btn dark" href="${encodeURI(r.video || FB)}" target="_blank" rel="noopener">${soon ? "Sundan kami sa Facebook" : "Panoorin ang video"}</a>` :
    r.file ? `<a class="btn dark" href="${encodeURI(r.file)}" download>I-download ang PDF</a>` :
    `<button class="btn dark" id="print">I-print o i-save bilang PDF</button>`;
  const rel = RESOURCES.filter(x => x !== r && (x.stage === r.stage || x.type === r.type)).slice(0, 3);
  $("#pageRead").innerHTML = `<header class="read-head"><div class="read-title">
      <a class="back" href="#library">Bumalik sa library</a><div>${kind(r)}</div><h1>${safe(r.title)}</h1><p>${safe(r.intro)}</p></div><div class="read-photo">${pic(r, false)}</div></header>
    <div class="read-body ${poster ? "poster" : ""}">
      ${soon ? '<p class="note">Ginagawa pa ang video na ito. Sundan ang aming Facebook page para mauna kang makapanood.</p>' : ""}
      ${r.tool ? toolBox(r, false) : ""}${body}
      <div class="no-print">${button}</div>
      <div class="rel"><h2>Basahin din</h2><div class="grid">${rel.map(x => card(x)).join("")}</div></div>
    </div>`;
  startTools($("#pageRead"));
  const p = $("#print"); if (p) p.onclick = () => window.print();
}
function credits() {
  $("#pageRead").innerHTML = `<header class="read-head plain"><div class="read-title"><a class="back" href="#library">Bumalik sa library</a><h1>Credits ng mga litrato</h1><p>Libreng gamitin ang mga litratong ito. Ni-resize at kinrop ang ilan.</p></div></header>
    <div class="read-body"><ul class="credits">${Object.entries(PHOTOS).filter(([, p]) => p.page).map(([id, p]) => `<li><img src="${p.src}" alt="" loading="lazy"><span>${safe((RESOURCES.find(r => r.id === id) || { title: id === "hero" ? "Hero" : "Contact" }).title)}<br>${safe(p.by || "Walang nakalagay na pangalan")}, ${p.licUrl ? `<a href="${encodeURI(p.licUrl)}" target="_blank" rel="noopener">${safe(p.lic)}</a>` : safe(p.lic)}, <a href="${encodeURI(decodeURI(p.page))}" target="_blank" rel="noopener">pinagmulan</a></span></li>`).join("")}</ul></div>`;
}
let wasReading = false;
function route() {
  const m = location.hash.match(/^#\/(.+)/);
  const r = m && (m[1] === "credits" ? { credits: true, title: "Credits ng mga litrato" } : [...RESOURCES, ...MODULES].find(x => x.id === m[1]));
  $("#pageHome").hidden = !!r; $("#pageRead").hidden = !r;
  document.title = r ? `${r.title} | Black Rooster` : "Black Rooster Learning Center";
  closeMenu();
  if (r) { r.credits ? credits() : MODULES.includes(r) ? readModule(r) : read(r); scrollTo({ top: 0, behavior: "instant" }); }
  else if (wasReading) { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); (t || document.body).scrollIntoView({ behavior: "instant" }); }
  wasReading = !!r;
}

/* ---------- menu at footer ---------- */
function closeMenu() { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
$("#menuBtn").onclick = () => $("#menuBtn").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = closeMenu;
$("#footNav").innerHTML = Object.entries(TYPES).map(([k, v]) => `<a href="#library" data-t="${k}">${v}</a>`).join("") + `<a href="${FB}" target="_blank" rel="noopener">Facebook</a><a href="#/credits">Credits ng litrato</a>`;
$("#footNav").onclick = e => { const a = e.target.closest("[data-t]"); if (a) setType(a.dataset.t); };
$("#yr").textContent = new Date().getFullYear();

draw();
addEventListener("hashchange", route);
route();
}
