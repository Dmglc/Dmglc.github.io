(function () {
  "use strict";

  var LAYERS = {
    interface: {
      tag: "LAYER 01 // INTERFACE",
      desc: "Zero-framework HTML, CSS, and hand-coded SVG schematics built for instant load times and Dark Reader stability."
    },
    automation: {
      tag: "LAYER 02 // AUTOMATION",
      desc: "Scheduled GitHub Actions fetch public APIs daily, detect real diffs with zero empty commits, and redeploy automatically."
    },
    network: {
      tag: "LAYER 03 // NETWORK SECURITY",
      desc: "Tailscale least-privilege ACL grants (default-deny SMB, interface-locked RDP), Cloudflare Malware DoH, and BitLocker + TPM."
    },
    privacy: {
      tag: "LAYER 04 // PRIVACY GATE",
      desc: "Self-scanning CI regex + secret blocklist blocks emails, phones, and private terms before a single file reaches production."
    }
  };

  var nodes = document.querySelectorAll(".layer-node");
  var tagEl = document.getElementById("layer-tag");
  var descEl = document.getElementById("layer-desc");

  function selectLayer(key) {
    var info = LAYERS[key];
    if (!info || !tagEl || !descEl) return;
    nodes.forEach(function (n) {
      n.classList.toggle("is-active", n.getAttribute("data-layer") === key);
    });
    tagEl.textContent = info.tag;
    descEl.textContent = info.desc;
  }

  nodes.forEach(function (node) {
    var key = node.getAttribute("data-layer");
    node.addEventListener("click", function () { selectLayer(key); });
    node.addEventListener("mouseenter", function () { selectLayer(key); });
    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLayer(key);
      }
    });
  });

  // Live telemetry from Earth Layers Public (same origin once deployed to dmglc.github.io)
  var badge = document.getElementById("el-telemetry");
  if (badge && window.fetch) {
    fetch("https://dmglc.github.io/earth-layers-public/data/status.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.checked) return;
        var dt = new Date(data.checked);
        if (isNaN(dt.getTime())) return;
        var hrs = Math.max(0, Math.floor((Date.now() - dt.getTime()) / 3600000));
        var when = hrs < 24 ? (hrs + "H AGO") : dt.toISOString().slice(0, 10);
        var fails = typeof data.failed === "number" ? data.failed : 0;
        badge.textContent = "LIVE ON GITHUB PAGES | LAST RUN: " + when + " | " + fails + " FAILURES";
      })
      .catch(function () {
        // Offline / local preview fallback stays intact
      });
  }
})();
