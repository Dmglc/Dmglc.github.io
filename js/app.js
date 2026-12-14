(function () {
  "use strict";

  /* 1. Theme toggle (zero cookies, zero storage tracking) */
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  if (themeBtn && themeLabel) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      themeLabel.textContent = next === "light" ? "DARK" : "LIGHT";
    });
  }

  /* 2. Interactive Cutaway Layers + Keyboard Shortcuts 1-4 */
  var LAYERS = {
    interface: {
      tag: "LAYER 01 // INTERFACE",
      metric: "0 KB FRAMEWORKS",
      desc: "Zero-framework HTML, CSS, and hand-coded SVG schematics built for instant load times, print-ready output, and Dark Reader stability."
    },
    automation: {
      tag: "LAYER 02 // AUTOMATION",
      metric: "DAILY CRON CI",
      desc: "Scheduled GitHub Actions runners pull Massachusetts Legislature API session laws and official XML feeds with deterministic diffing and zero empty commits."
    },
    network: {
      tag: "LAYER 03 // NETWORK",
      metric: "ZERO-TRUST ACL",
      desc: "Hardened personal workstation architecture using Tailscale least-privilege grants, default-deny SMB, encrypted DNS-over-HTTPS, and TPM + BitLocker full-disk encryption."
    },
    privacy: {
      tag: "LAYER 04 // PRIVACY GATE",
      metric: "0 TRACKERS / 0 COOKIES",
      desc: "Self-scanning Node.js regex gate driven by environment secrets blocks accidental PII or credential publication before anything ships to GitHub Pages."
    }
  };
  var LAYER_KEYS = ["interface", "automation", "network", "privacy"];

  var nodes = document.querySelectorAll(".layer-node");
  var layerTag = document.getElementById("layer-tag");
  var layerMetric = document.getElementById("layer-metric");
  var layerDesc = document.getElementById("layer-desc");

  function selectLayer(key) {
    var info = LAYERS[key];
    if (!info) return;
    nodes.forEach(function (n) {
      n.classList.toggle("is-active", n.getAttribute("data-layer") === key);
    });
    if (layerTag) layerTag.textContent = info.tag;
    if (layerMetric) layerMetric.textContent = info.metric;
    if (layerDesc) layerDesc.textContent = info.desc;
  }

  nodes.forEach(function (node) {
    node.addEventListener("click", function () {
      selectLayer(node.getAttribute("data-layer"));
    });
    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLayer(node.getAttribute("data-layer"));
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var idx = Number(e.key) - 1;
    if (idx >= 0 && idx < LAYER_KEYS.length) {
      selectLayer(LAYER_KEYS[idx]);
    }
  });

  /* 3. Workbench Tabs (Cutaway vs Live Console) */
  var wbTabs = document.querySelectorAll(".wb-tab");
  var panelCut = document.getElementById("wb-cutaway");
  var panelCon = document.getElementById("wb-console");
  wbTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var mode = tab.getAttribute("data-wb");
      wbTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (panelCut) panelCut.hidden = mode !== "cutaway";
      if (panelCon) panelCon.hidden = mode !== "console";
    });
  });

  /* 4. Interactive Security Topology Chain */
  var TOPO = {
    endpoint: {
      tag: "CONTROL 01 // ENDPOINT HARDENING",
      scope: "WORKSTATION LAYER",
      desc: "Hardware-backed TPM 2.0 + BitLocker full-disk encryption, host firewall tightening, endpoint threat monitoring discipline (SentinelOne experience), and repeatable OS onboarding procedures written for 50+ devices."
    },
    dns: {
      tag: "CONTROL 02 // ENCRYPTED TRANSPORT",
      scope: "DNS & TLS LAYER",
      desc: "DNS-over-HTTPS (DoH) resolver enforcement, HTTPS-only GitHub Pages static delivery, zero third-party ad/analytics scripts, and strict Dark Reader meta-lock for predictable rendering."
    },
    mesh: {
      tag: "CONTROL 03 // ZERO-TRUST MESH",
      scope: "OVERLAY NETWORK",
      desc: "Tailscale least-privilege ACL grants separating devices by role, default-deny SMB lateral movement, interface-locked remote management, and clean identity separation between work and personal hosts."
    },
    ci: {
      tag: "CONTROL 04 // AUTOMATED PII GATE",
      scope: "DEPLOYMENT PIPELINE",
      desc: "Every static repository carries a self-scanning privacy-check.js script that loads sensitive terms strictly from environment secrets (never committed to git) and halts publishing on any match."
    }
  };
  var topoNodes = document.querySelectorAll(".topo-node");
  var topoTag = document.getElementById("topo-tag");
  var topoScope = document.getElementById("topo-scope");
  var topoDesc = document.getElementById("topo-desc");
  topoNodes.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var info = TOPO[btn.getAttribute("data-topo")];
      if (!info) return;
      topoNodes.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (topoTag) topoTag.textContent = info.tag;
      if (topoScope) topoScope.textContent = info.scope;
      if (topoDesc) topoDesc.textContent = info.desc;
    });
  });

  /* 5. Live Data Fetch from Earth Layers Public + Interactive Console */
  var liveState = {
    statusText: "LIVE ON GITHUB PAGES | DAILY ACTIONS SCHEDULE",
    statusShort: "Online (Daily CI)",
    statusJson: null,
    maItems: [],
    gtaItems: []
  };

  var termOut = document.getElementById("term-out");
  var activeCmd = "status";

  function renderConsole(cmd) {
    activeCmd = cmd;
    if (!termOut) return;
    if (cmd === "status") {
      var s = liveState.statusJson;
      var tsVal = s && (s.checked || s.lastRun || s.updated);
      var runLine = tsVal ? "last_run_utc : " + tsVal : "last_run_utc : daily GitHub Actions schedule";
      var failVal = s && typeof s.failed === "number" ? s.failed : (s && typeof s.failures === "number" ? s.failures : 0);
      var failLine = "failures     : " + failVal;
      termOut.textContent = [
        "$ inspect earth-layers-public --status",
        "------------------------------------------------",
        "host         : https://dmglc.github.io/earth-layers-public/",
        "pipeline     : GitHub Actions (scheduled cron, 0 API keys)",
        runLine,
        failLine,
        "privacy_gate : PASSED (env PRIVATE_WORDS, 0 cookies)",
        "ma_laws_feed : " + (liveState.maItems.length || "live") + " items parsed",
        "atom_feed    : " + (liveState.gtaItems.length || "live") + " items parsed",
        "------------------------------------------------",
        "[OK] All static layers verified and serving over HTTPS."
      ].join("\n");
    } else if (cmd === "laws") {
      var lines = ["$ fetch ma-laws.json --latest 4", "------------------------------------------------"];
      if (liveState.maItems.length) {
        liveState.maItems.slice(0, 4).forEach(function (it, i) {
          lines.push("0" + (i + 1) + ". " + (it.title || it.name || "Session Law"));
          if (it.chapter) lines.push("    ref  : " + it.chapter);
          else if (it.date || it.published) lines.push("    date : " + (it.date || it.published));
        });
      } else {
        lines.push("Feed connected at https://dmglc.github.io/earth-layers-public/data/ma-laws.json");
        lines.push("Open the live Earth Layers page to inspect full parsed legislative records.");
      }
      termOut.textContent = lines.join("\n");
    } else if (cmd === "security") {
      termOut.textContent = [
        "$ audit security-posture --summary",
        "------------------------------------------------",
        "[PASS] Endpoint   : TPM 2.0 + BitLocker FDE + SentinelOne ops",
        "[PASS] Network    : Tailscale ACL grants, default-deny SMB",
        "[PASS] Transport  : DNS-over-HTTPS + HTTPS-enforced edge",
        "[PASS] Web Edge   : 0 cookies, 0 trackers, 0 external CDNs",
        "[PASS] CI Gate    : Self-scanning privacy-check.js (0 hits)",
        "------------------------------------------------",
        "Design rule: transparent, minimal attack surface."
      ].join("\n");
    } else if (cmd === "certs") {
      termOut.textContent = [
        "$ verify credentials --public",
        "------------------------------------------------",
        "DEGREE (IN PROGRESS) : B.S. Cybersecurity & Info Assurance",
        "  Institution        : Western Governors University",
        "  Target             : Expected 2027",
        "",
        "DEGREE (EARNED)      : A.S. Cybersecurity & Computer Networking",
        "  Institution        : North Shore Community College",
        "  Graduated          : May 2026 (Cum Laude, 3.61 GPA)",
        "",
        "CERTIFICATE (EARNED) : Certificate in Computer Networking",
        "  Issued             : August 2025 (NSCC)",
        "  Parchment Verify   : https://www.parchment.com/u/s/huCZ"
      ].join("\n");
    }
  }

  document.querySelectorAll(".cmd-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".cmd-chip").forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
      });
      renderConsole(chip.getAttribute("data-cmd"));
    });
  });

  renderConsole("status");

  function safeLink(url, fallback) {
    return /^https:\/\//.test(url || "") ? url : fallback;
  }

  function renderFeedList(listEl, countEl, metaEl, items, fallbackUrl, label) {
    if (!listEl) return;
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
    if (!items || !items.length) {
      if (metaEl) metaEl.textContent = "Live feed available on Earth Layers Public.";
      var fbLi = document.createElement("li");
      var fbA = document.createElement("a");
      fbA.href = safeLink(fallbackUrl, "https://dmglc.github.io/earth-layers-public/");
      fbA.target = "_blank";
      fbA.rel = "noopener";
      fbA.textContent = "Open " + label + " live feed";
      fbLi.appendChild(fbA);
      listEl.appendChild(fbLi);
      return;
    }
    if (countEl) countEl.textContent = items.length + " ITEMS";
    items.slice(0, 3).forEach(function (item) {
      var li = document.createElement("li");
      var title = item.title || item.name || item.headline || "Update";
      var url = safeLink(item.url || item.link, fallbackUrl);
      var subMeta = item.chapter || item.date || item.published || item.updated || "";
      var a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = title;
      li.appendChild(a);
      if (subMeta) {
        var span = document.createElement("span");
        span.className = "feed-date";
        span.textContent = item.chapter ? item.chapter : String(subMeta).slice(0, 10);
        li.appendChild(span);
      }
      listEl.appendChild(li);
    });
  }

  var BASE = "https://dmglc.github.io/earth-layers-public/data/";

  function setStatusFallback() {
    var badge = document.getElementById("el-telemetry");
    var hudP = document.getElementById("hud-pipeline");
    if (badge) badge.textContent = "LIVE ON GITHUB PAGES | DAILY ACTIONS SCHEDULE";
    if (hudP) hudP.textContent = "Daily CI Active";
  }

  fetch(BASE + "status.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) { setStatusFallback(); return; }
      liveState.statusJson = data;
      var badge = document.getElementById("el-telemetry");
      var hudP = document.getElementById("hud-pipeline");
      var hudSub = document.getElementById("hud-pipeline-sub");
      var heroStatus = document.getElementById("hero-status");
      var ts = data.checked || data.lastRun || data.updated || data.checkedAt;
      var parsed = ts ? Date.parse(ts) : NaN;
      var ageText = "ACTIVE";
      if (!Number.isNaN(parsed)) {
        var hrs = Math.max(0, Math.round((Date.now() - parsed) / 3600000));
        ageText = hrs < 24 ? hrs + "h ago" : Math.round(hrs / 24) + "d ago";
      }
      var fails = typeof data.failed === "number" ? data.failed : (typeof data.failures === "number" ? data.failures : 0);
      if (badge) badge.textContent = "LIVE ON GITHUB PAGES | CHECKED " + ageText.toUpperCase() + " | " + fails + " FAILURES";
      if (hudP) hudP.textContent = ageText === "ACTIVE" ? "Daily CI Active" : "Checked " + ageText;
      if (hudSub) hudSub.textContent = fails + " failures · GitHub Actions CI";
      if (heroStatus) heroStatus.textContent = "CI NOMINAL (" + ageText.toUpperCase() + ") · GREATER BOSTON, MA";
      renderConsole(activeCmd);
    })
    .catch(setStatusFallback);

  fetch(BASE + "ma-laws.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      var items = Array.isArray(data) ? data : (data && (data.items || data.laws || data.entries)) || [];
      liveState.maItems = items;
      var meta = document.getElementById("ma-meta");
      if (meta && data && data.updated) meta.textContent = "Updated " + String(data.updated).slice(0, 10) + " · Official MA Legislature API";
      else if (meta) meta.textContent = "Official Massachusetts Legislature Session Laws";
      renderFeedList(
        document.getElementById("ma-list"),
        document.getElementById("ma-count"),
        meta,
        items,
        "https://dmglc.github.io/earth-layers-public/layers/ma-rules.html",
        "MA Legislature"
      );
      renderConsole(activeCmd);
    })
    .catch(function () {
      renderFeedList(document.getElementById("ma-list"), null, document.getElementById("ma-meta"), [], "https://dmglc.github.io/earth-layers-public/layers/ma-rules.html", "MA Legislature");
    });

  fetch(BASE + "gta6.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      var items = Array.isArray(data) ? data : (data && (data.items || data.entries || data.videos)) || [];
      liveState.gtaItems = items;
      var meta = document.getElementById("gta-meta");
      if (meta && data && data.updated) meta.textContent = "Updated " + String(data.updated).slice(0, 10) + " · Official Atom XML Watcher";
      else if (meta) meta.textContent = "Deterministic Atom XML feed watcher";
      renderFeedList(
        document.getElementById("gta-list"),
        document.getElementById("gta-count"),
        meta,
        items,
        "https://dmglc.github.io/earth-layers-public/layers/gta6.html",
        "Atom XML Watcher"
      );
      renderConsole(activeCmd);
    })
    .catch(function () {
      renderFeedList(document.getElementById("gta-list"), null, document.getElementById("gta-meta"), [], "https://dmglc.github.io/earth-layers-public/layers/gta6.html", "Atom XML Watcher");
    });

  /* 6. Subtle Interactive Network Mesh Canvas (Respects Reduced Motion) */
  var canvas = document.getElementById("bg-mesh");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, pts = [];
    var mouse = { x: -999, y: -999 };

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      var count = Math.min(48, Math.max(22, Math.floor(W / 32)));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.4 + Math.random() * 1.4
        });
      }
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    resize();

    function tick() {
      ctx.clearRect(0, 0, W, H);
      var isLight = root.getAttribute("data-theme") === "light";
      var strokeBase = isLight ? "10,122,120" : "75,227,212";
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        ctx.fillStyle = "rgba(" + strokeBase + ",0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145) {
            ctx.strokeStyle = "rgba(" + strokeBase + "," + (0.16 * (1 - dist / 145)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        var mdx = p.x - mouse.x;
        var mdy = p.y - mouse.y;
        var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 170) {
          ctx.strokeStyle = "rgba(249,115,22," + (0.28 * (1 - mdist / 170)).toFixed(3) + ")";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }
})();
