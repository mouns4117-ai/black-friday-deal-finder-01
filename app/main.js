// BF Deal Finder — search, filters, sorting and deal detail pages.
// All data comes from data.js in this same folder; nothing is fetched.
(function () {
  "use strict";

  var COLORS = ["#c8102e", "#0b4a7a", "#0e7a3d", "#7a4a0b", "#5b2a86", "#0f766e"];
  var grid = document.getElementById("grid");
  var detail = document.getElementById("detail");
  var count = document.getElementById("count");
  var q = document.getElementById("q");
  var categorySel = document.getElementById("category");
  var storeSel = document.getElementById("store");
  var minOffSel = document.getElementById("minOff");
  var sortSel = document.getElementById("sort");

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }
  function pct(d) {
    return Math.round((1 - d.sale / d.usual) * 100);
  }
  function save(d) {
    return d.usual - d.sale;
  }
  function verdict(d) {
    var p = pct(d);
    if (p >= 40) return { label: "Deep cut — real deal", cls: "v-deep" };
    if (p >= 25) return { label: "Real deal", cls: "v-real" };
    if (p >= 15) return { label: "Decent", cls: "v-decent" };
    return { label: "Weak — barely a deal", cls: "v-weak" };
  }
  function initials(name) {
    return name.split(/[^A-Za-z0-9]+/).filter(function (w) { return /^[A-Za-z]/.test(w); })
      .slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
  }
  function colorFor(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return COLORS[h % COLORS.length];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function cardHTML(d) {
    var v = verdict(d);
    return '<article class="card">' +
      '<div class="thumb" style="background:' + colorFor(d.id) + '">' + esc(initials(d.name)) + '</div>' +
      '<h2><a href="#/deal/' + esc(d.id) + '">' + esc(d.name) + '</a></h2>' +
      '<p class="meta"><span class="store">' + esc(d.store) + '</span><span>' + esc(d.category) + '</span><span>ends ' + esc(d.ends) + '</span></p>' +
      '<p class="price-row"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">' + pct(d) + '% off</span></p>' +
      '<p><span class="verdict ' + v.cls + '">' + esc(v.label) + '</span></p>' +
      '<p class="blurb">' + esc(d.blurb) + '</p>' +
      '<p class="checked">Checked ' + esc(d.checked) + ' &middot; ' + esc(d.source) + '</p>' +
      '<a class="cta" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
      '</article>';
  }

  function filtered() {
    var term = q.value.trim().toLowerCase();
    var cat = categorySel.value, store = storeSel.value;
    var min = Number(minOffSel.value);
    var list = DEALS.filter(function (d) {
      if (cat && d.category !== cat) return false;
      if (store && d.store !== store) return false;
      if (pct(d) < min) return false;
      if (term && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(term) === -1) return false;
      return true;
    });
    var mode = sortSel.value;
    list.sort(function (a, b) {
      if (mode === "save") return save(b) - save(a);
      if (mode === "price") return a.sale - b.sale;
      if (mode === "name") return a.name.localeCompare(b.name);
      return pct(b) - pct(a);
    });
    return list;
  }

  function renderList() {
    var list = filtered();
    detail.hidden = true;
    detail.innerHTML = "";
    count.textContent = list.length + (list.length === 1 ? " deal" : " deals") +
      " — total savings $" + Math.round(list.reduce(function (s, d) { return s + save(d); }, 0)).toLocaleString("en-US");
    grid.innerHTML = list.length ? list.map(cardHTML).join("") :
      '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
  }

  function renderDetail(id) {
    var d = null;
    for (var i = 0; i < DEALS.length; i++) if (DEALS[i].id === id) d = DEALS[i];
    if (!d) { renderList(); return; }
    var v = verdict(d);
    grid.innerHTML = "";
    count.textContent = "";
    detail.hidden = false;
    detail.innerHTML =
      '<p><a class="back" href="#/">&larr; All deals</a></p>' +
      '<h2>' + esc(d.name) + '</h2>' +
      '<p class="meta"><span class="store">' + esc(d.store) + '</span><span>' + esc(d.category) + '</span><span>sale ends ' + esc(d.ends) + '</span></p>' +
      '<p class="price-row"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">' + pct(d) + '% off — you save ' + money(save(d)) + '</span></p>' +
      '<p><span class="verdict ' + v.cls + '">' + esc(v.label) + '</span></p>' +
      '<p>' + esc(d.blurb) + '</p>' +
      '<table><tbody>' +
      '<tr><th>Store</th><td>' + esc(d.store) + '</td></tr>' +
      '<tr><th>Sale price</th><td>' + money(d.sale) + '</td></tr>' +
      '<tr><th>Usual price</th><td>' + money(d.usual) + ' (the store\u2019s own regular / comparable price)</td></tr>' +
      '<tr><th>Checked</th><td>' + esc(d.checked) + ' — ' + esc(d.source) + '</td></tr>' +
      '<tr><th>Why this verdict</th><td>' + pct(d) + '% off the usual price. ' +
        (pct(d) >= 40 ? "A cut this deep on a current product is the real thing." :
         pct(d) >= 25 ? "A solid cut on a current product — a genuine Black Friday deal." :
         pct(d) >= 15 ? "A real but modest cut. Buy it if you already wanted it; do not stretch for it." :
         "Under 15% off is barely a discount. The price is honest, the deal is not exciting.") +
      '</td></tr>' +
      '</tbody></table>' +
      '<p><a class="cta" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a></p>' +
      '<p class="fine">Prices were checked ' + esc(d.checked) + ' and can change or sell out. Confirm the price on the store page before you buy.</p>';
    window.scrollTo(0, 0);
  }

  function route() {
    var m = location.hash.match(/^#\/deal\/([\w-]+)$/);
    if (m) renderDetail(m[1]); else renderList();
  }

  // Populate filter options from the data itself.
  var cats = [], stores = [];
  DEALS.forEach(function (d) {
    if (cats.indexOf(d.category) === -1) cats.push(d.category);
    if (stores.indexOf(d.store) === -1) stores.push(d.store);
  });
  cats.sort().forEach(function (c) {
    var o = document.createElement("option"); o.value = c; o.textContent = c; categorySel.appendChild(o);
  });
  stores.sort().forEach(function (s) {
    var o = document.createElement("option"); o.value = s; o.textContent = s; storeSel.appendChild(o);
  });

  // Header stats.
  var totalSave = DEALS.reduce(function (s, d) { return s + save(d); }, 0);
  var best = DEALS.reduce(function (a, b) { return pct(b) > pct(a) ? b : a; });
  document.getElementById("stats").innerHTML =
    "<div><dt>Deals checked</dt><dd>" + DEALS.length + "</dd></div>" +
    "<div><dt>Stores</dt><dd>" + stores.length + "</dd></div>" +
    "<div><dt>Total savings</dt><dd>$" + Math.round(totalSave).toLocaleString("en-US") + "</dd></div>" +
    "<div><dt>Deepest cut</dt><dd>" + pct(best) + "%</dd></div>";

  [q, categorySel, storeSel, minOffSel, sortSel].forEach(function (el) {
    el.addEventListener("input", renderList);
    el.addEventListener("change", renderList);
  });
  window.addEventListener("hashchange", route);
  route();
})();
