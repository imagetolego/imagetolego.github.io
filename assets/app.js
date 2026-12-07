(function () {
  "use strict";

  var ATTRS = [
    ["quality", "Quality"],
    ["output", "Output & instructions"],
    ["price", "Price / value"],
    ["speed", "Speed"],
    ["ease", "Ease of use"]
  ];

  var tools = (window.TOOLS || []).map(function (t) {
    var r = t.ratings, sum = 0;
    ATTRS.forEach(function (a) { sum += r[a[0]]; });
    t.overall = Math.round((sum / ATTRS.length) * 10) / 10;
    return t;
  });

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) {
      String(text).split(/\{(\d+)\}/).forEach(function (part, i) {
        if (i % 2 === 0) { if (part) e.appendChild(document.createTextNode(part)); return; }
        var sup = document.createElement("sup"), a = document.createElement("a");
        a.href = "#fn-" + part; a.textContent = part; sup.appendChild(a); e.appendChild(sup);
      });
    }
    return e;
  }

  function stars(n) {
    var s = el("span", "stars");
    s.setAttribute("aria-label", n + " out of 5 stars");
    s.textContent = "★★★★★".slice(0, Math.round(n)) + "☆☆☆☆☆".slice(0, 5 - Math.round(n));
    return s;
  }

  function outLink(t, text, cls) {
    var a = el("a", cls || "", text);
    a.href = t.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.className += " out";
    a.setAttribute("data-tool", t.name);
    return a;
  }

  function figure(src, label, t) {
    var f = el("figure");
    var img = el("img");
    img.src = src;
    img.alt = t.name + " example " + label.toLowerCase();
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.onerror = function () { f.remove(); };
    f.appendChild(img);
    f.appendChild(el("figcaption", null, label));
    return f;
  }

  function card(t) {
    var c = el("article", "card");
    c.id = cardId(t);

    var head = el("div", "card-head");
    var h = el("h3");
    h.appendChild(outLink(t, t.name));
    head.appendChild(h);
    var ov = el("div", "overall");
    ov.appendChild(el("span", "score", t.overall.toFixed(1)));
    ov.appendChild(stars(t.overall));
    head.appendChild(ov);
    c.appendChild(head);
    c.appendChild(el("p", "tagline", t.tagline));

    var body = el("div", "card-body");
    var info = el("dl", "info");
    [["Input", t.input], ["Output", t.output], ["How it works", t.how],
     ["Cost", t.cost], ["Speed", t.speed], ["Limits", t.caveats]].forEach(function (p) {
      info.appendChild(el("dt", null, p[0]));
      info.appendChild(el("dd", null, p[1]));
    });
    body.appendChild(info);

    var side = el("div", "side");
    var rt = el("table", "ratings");
    ATTRS.forEach(function (a) {
      var tr = el("tr");
      tr.appendChild(el("th", null, a[1]));
      var td = el("td");
      td.appendChild(stars(t.ratings[a[0]]));
      tr.appendChild(td);
      rt.appendChild(tr);
    });
    side.appendChild(rt);

    if (t.example) {
      var ex = el("div", "example");
      var figs = el("div", "figs");
      if (t.example.in) figs.appendChild(figure(t.example.in, "Input", t));
      if (t.example.out) figs.appendChild(figure(t.example.out, "Output", t));
      ex.appendChild(figs);
      var cap = el("p", "excap", t.example.caption + " ");
      cap.appendChild(outLink(t, "Source"));
      ex.appendChild(cap);
      side.appendChild(ex);
    }
    body.appendChild(side);
    c.appendChild(body);

    var foot = el("div", "card-foot");
    foot.appendChild(outLink(t, "Visit " + t.name + " →", "btn"));
    c.appendChild(foot);
    return c;
  }

  function render(mode) {
    var list = tools.slice();
    if (mode === "random") shuffle(list);
    else if (mode === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else list.sort(function (a, b) {
      var va = mode === "overall" ? a.overall : a.ratings[mode];
      var vb = mode === "overall" ? b.overall : b.ratings[mode];
      return (vb - va) || (b.overall - a.overall) || a.name.localeCompare(b.name);
    });
    var root = document.getElementById("tool-list");
    root.textContent = "";
    list.forEach(function (t) { root.appendChild(card(t)); });
    renderTable(list, mode);
  }

  function renderTable(list, mode) {
    var tb = document.querySelector("#glance tbody");
    tb.textContent = "";
    list.forEach(function (t) {
      var tr = el("tr");
      var name = el("td", "tname");
      var a = el("a", null, t.name);
      a.href = "#" + cardId(t);
      name.appendChild(a);
      tr.appendChild(name);
      var o = el("td", "num overall-cell", t.overall.toFixed(1));
      tr.appendChild(o);
      ATTRS.forEach(function (at) { tr.appendChild(el("td", "num", t.ratings[at[0]])); });
      tr.appendChild(el("td", null, t.costShort));
      tr.appendChild(el("td", null, t.bestFor));
      tb.appendChild(tr);
    });
    document.querySelectorAll("#glance th[data-sort]").forEach(function (th) {
      th.classList.toggle("active", th.getAttribute("data-sort") === mode);
    });
  }

  function cardId(t) { return "tool-" + t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  var sel = document.getElementById("sort");
  var initial = (location.hash.match(/sort=(\w+)/) || [])[1];
  if (initial && sel.querySelector('option[value="' + initial + '"]')) sel.value = initial;
  sel.addEventListener("change", function () {
    render(sel.value);
    track("sort-" + sel.value, "Sort: " + sel.value);
  });
  render(sel.value);
  document.querySelectorAll("#glance th[data-sort]").forEach(function (th) {
    th.addEventListener("click", function () {
      sel.value = th.getAttribute("data-sort");
      sel.dispatchEvent(new Event("change"));
    });
  });

  // Analytics: count outbound clicks as GoatCounter events (no cookies, no personal data).
  function track(path, title) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: title, event: true });
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.out");
    if (!a) return;
    var tool = a.getAttribute("data-tool") || a.hostname;
    track("outbound-" + tool.toLowerCase().replace(/[^a-z0-9]+/g, "-"), "Outbound: " + tool + " (" + a.href + ")");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
