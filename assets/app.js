"use strict";

const DIMS = [
  { key: "H", label: "Hypothesis", q: "What does the study claim?" },
  { key: "O", label: "Operationalisation", q: "How is it tested, with which variables?" },
  { key: "C", label: "Context", q: "Which conditions matter?" },
  { key: "E", label: "Evidence", q: "Does it support or contradict BR?" }
];
const VERDICT = { supports: "supports BR", contradicts: "contradicts BR", neutral: "neutral" };
const byId = id => STUDIES.find(s => s.id === id);

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  kids.flat().forEach(c => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
  return n;
}
const doi = s => el("a", { href: "https://doi.org/" + s.doi, target: "_blank", rel: "noopener" }, "doi:" + s.doi);
const verdict = s => el("span", { class: "v " + s.verdict }, VERDICT[s.verdict]);

// small helper for the "Show: a · b · c" text toggles
function toggles(selector, attr, onPick) {
  const links = document.querySelectorAll(selector);
  links.forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    links.forEach(x => x.classList.toggle("on", x === a));
    onPick(a.dataset[attr]);
  }));
}

/* 1. hypothesis */
function renderHypothesis() {
  document.getElementById("hik-def").textContent = HYPOTHESIS.hik;
  document.getElementById("n-total").textContent = HYPOTHESIS.sheet.total;
  const fill = (id, rows) => {
    const t = document.getElementById(id);
    rows.forEach(([m, n]) => t.append(el("tr", {}, el("td", {}, m), el("td", { class: "num" }, String(n)))));
  };
  fill("bio-table", HYPOTHESIS.biodiversityMeasures);
  fill("res-table", HYPOTHESIS.resistanceMeasures);
  const s = HYPOTHESIS.sheet;
  document.getElementById("fw-sentence").textContent =
    `Only ${s.freshwater} entries (${s.freshwaterPapers} papers) involve freshwater. Of these, ${s.supported} support BR, ` +
    `${s.questioned} question it and ${s.undecided} are undecided, so freshwater is both under-studied and split.`;
}

/* 2. studies */
function renderStudies() {
  const ol = document.getElementById("study-list");
  STUDIES.forEach(s => ol.append(el("li", {},
    el("p", {}, el("b", {}, s.short), " — ", s.system.toLowerCase(), "; ", s.design.toLowerCase(), ", ", s.setting, ". ",
      "Invader: ", s.invader, ". My reading: ", verdict(s), "."),
    el("p", { class: "ref" }, s.cite, " ", doi(s),
      el("br"), `Expert sheet: ${s.hik.verdict.toLowerCase()}; coded as "${s.hik.biodiversity}" → "${s.hik.resistance}".`))));
}

/* 3. comparison table */
let dimFilter = "all";
function renderMatrix() {
  const t = document.getElementById("matrix");
  t.innerHTML = "";
  t.append(el("thead", {}, el("tr", {}, el("th", {}, ""), STUDIES.map(s => el("th", { scope: "col" }, s.short)))));
  const body = el("tbody");
  DIMS.filter(d => dimFilter === "all" || d.key === dimFilter).forEach(d => {
    body.append(el("tr", {},
      el("th", { scope: "row" }, el("span", { class: "dim" }, d.key), " ", d.label, el("br"), el("small", {}, d.q)),
      STUDIES.map(s => el("td", {
        tabindex: "0", "data-study": s.id, "data-dim": d.key,
        onclick: e => showDetail(s, d, e.currentTarget),
        onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showDetail(s, d, e.currentTarget); } }
      }, s[d.key].summary))));
  });
  t.append(body);
}
function showDetail(s, d, cell) {
  document.querySelectorAll("#matrix td.sel").forEach(c => c.classList.remove("sel"));
  cell.classList.add("sel");
  const b = s[d.key];
  const box = document.getElementById("detail");
  box.innerHTML = "";
  box.append(el("h3", {}, `${s.short}: ${d.label.toLowerCase()}`));
  if (b.detail) box.append(el("p", {}, b.detail));
  if (d.key === "O") box.append(el("p", {},
    el("b", {}, "Biodiversity measured as: "), b.biodiversity, ". ",
    el("b", {}, "Resistance measured as: "), b.resistance, ". ",
    el("b", {}, "Manipulated: "), b.manipulated, "."));
  if (d.key === "C") box.append(el("p", {}, el("b", {}, "Conditions that matter: "), b.factors.join("; "), "."));
  if (d.key === "E") box.append(el("p", {}, el("b", {}, "Stance: "), b.stance, ". ", b.keyResult));
  box.append(el("p", { class: "src-h" }, "Sources in the paper:"),
    el("ul", { class: "src" }, b.refs.map(r => el("li", {}, el("span", { class: "pg" }, r.where), " — ", r.what))));
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* 4. variables */
function renderFlow() {
  const ns = "http://www.w3.org/2000/svg";
  const W = 760, rowH = 70, top = 34, H = top + rowH * STUDIES.length + 6;
  const x = [0, 270, 540], w = 220;
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Each study's biodiversity measure, resistance measure and result");
  const add = (parent, tag, a, text) => {
    const n = document.createElementNS(ns, tag);
    Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v));
    if (text) n.textContent = text;
    parent.append(n); return n;
  };
  ["native biodiversity as measured", "resistance as measured", "result"].forEach((t, i) => add(svg, "text", { x: x[i], y: 14, class: "colhead" }, t));
  const label = {
    lennon: ["Shannon index on biomass", "invader present over 6 weeks"],
    dzialowski: ["native community removed or kept", "established above stocking density"],
    capers: ["species richness, plant density", "invasive richness, occurrence"]
  };
  STUDIES.forEach((s, i) => {
    const y = top + i * rowH;
    const g = add(svg, "g", { class: "frow " + s.verdict, "data-study": s.id, tabindex: "0" });
    add(g, "text", { x: 0, y: y + 8, class: "who" }, s.short);
    const texts = [label[s.id][0], label[s.id][1], VERDICT[s.verdict]];
    texts.forEach((t, j) => {
      add(g, "rect", { x: x[j], y: y + 16, width: w, height: 32, class: "box" });
      add(g, "text", { x: x[j] + 8, y: y + 37, class: "t" }, t);
      if (j < 2) add(g, "line", { x1: x[j] + w, y1: y + 32, x2: x[j + 1], y2: y + 32, class: "ln" });
    });
    const hl = on => document.querySelectorAll(`[data-study="${s.id}"]`).forEach(n => n.classList.toggle("hl", on));
    ["mouseenter", "focus"].forEach(ev => g.addEventListener(ev, () => hl(true)));
    ["mouseleave", "blur"].forEach(ev => g.addEventListener(ev, () => hl(false)));
  });
  document.getElementById("flow").append(svg);

  const t = document.getElementById("var-table");
  t.append(el("thead", {}, el("tr", {}, el("th", {}, ""), ["Native biodiversity", "Resistance", "Manipulated", "Expert sheet coding"].map(h => el("th", {}, h)))));
  const body = el("tbody");
  STUDIES.forEach(s => body.append(el("tr", { "data-study": s.id },
    el("th", { scope: "row" }, s.short),
    el("td", {}, s.O.biodiversity), el("td", {}, s.O.resistance), el("td", {}, s.O.manipulated),
    el("td", {}, `${s.hik.biodiversity} → ${s.hik.resistance}`))));
  t.append(body);
}

/* 5. differences */
function renderDiffs(kind = "all") {
  const ol = document.getElementById("diff-list");
  ol.innerHTML = "";
  DIFFERENCES.filter(d => kind === "all" || d.kind === kind).forEach(d => ol.append(el("li", {},
    el("p", {}, el("span", { class: "lab " + (d.kind === "meaning" ? "s" : "m") }, d.kind), " ", el("b", {}, d.title + ". "), d.text,
      el("span", { class: "who-small" }, " (" + d.studies.map(byId).map(s => s.short).join("; ") + ")")))));
}

renderHypothesis(); renderStudies(); renderMatrix(); renderFlow(); renderDiffs();
toggles("#compare .show-only a", "dim", v => { dimFilter = v; renderMatrix(); document.getElementById("detail").innerHTML = ""; });
toggles("#differences .show-only a", "kind", v => renderDiffs(v));
