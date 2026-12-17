/* Pragyan 2026 · Sponsorship Board · drawn illustrations, icons and the mascot.
   All hand-made SVG, so the board works offline. */
(function () {
  "use strict";

  function icon(body) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  var icons = {
    data: icon('<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>'),
    design: icon('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>'),
    search: icon('<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.6-4.6"/>'),
    send: icon('<path d="M21.5 2.5L11 13"/><path d="M21.5 2.5l-6.8 19-3.7-8.5-8.5-3.7 19-6.8z"/>'),
    deal: icon('<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5h7M8.5 10.5h7M10.2 7.5c3.4 0 3.4 6 0 6H8.5l5 4"/>'),
    check: icon('<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V2.8h6V4"/><path d="M9 13l2 2 4-4.2"/>'),
    renew: icon('<path d="M20.5 12a8.5 8.5 0 0 1-14.8 5.7L3.5 15.5"/><path d="M3.5 20.5v-5h5"/><path d="M3.5 12A8.5 8.5 0 0 1 18.3 6.3l2.2 2.2"/><path d="M20.5 3.5v5h-5"/>'),
    people: icon('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2c2.2.6 3.5 2.8 3.5 5.8"/>'),
    camera: icon('<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>'),
    target: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
    terminal: icon('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M13 15h4"/>'),
    table: icon('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M3 15h18M9 4v16"/>'),
    contact: icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'),
    todo: icon('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/>'),
    book: icon('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5v-15M8 7h8"/>'),
    shield: icon('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    parking: icon('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>'),
    download: icon('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
    pdf: icon('<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14 2.5V7h5"/><path d="M9 13h6M9 16.5h6"/>'),
    back: icon('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    expand: icon('<path d="M7 9.5l5 5 5-5"/>'),
    spark: icon('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),
    clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')
  };

  var nodeIcon = {
    s1: "data", s2: "design", "A-pro": "search", "B-pro": "search", "C-pro": "search",
    "A-out": "send", "B-out": "send", "C-out": "send", s5: "deal", s6: "check", s7: "renew",
    warm: "people", side: "camera"
  };
  var panelIcon = {
    tactics: "target", prompts: "terminal", sheet: "table", contacts: "contact", todo: "todo",
    downloads: "download", vocab: "book", rules: "shield", team: "people", parking: "parking"
  };

  /* Jammu at dusk: Trikuta hills, temple spires, a campus block, fest lights, a chai stall. */
  var bulbs = "";
  var bx = [300, 330, 360, 390, 420, 450, 480, 510, 540, 570, 600, 630, 660];
  bx.forEach(function (x, i) {
    var y = 92 + Math.sin((i / (bx.length - 1)) * Math.PI) * 16;
    var col = ["#f5b544", "#ff7a9c", "#6f74ff", "#22c29a"][i % 4];
    bulbs += '<circle class="bulb" style="animation-delay:' + (i * 0.37).toFixed(2) + 's" cx="' + x + '" cy="' + y.toFixed(1) + '" r="3.2" fill="' + col + '"/>';
  });
  var windows = "";
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 6; c++) {
      var lit = (r * 6 + c) % 3 !== 1;
      windows += '<rect class="' + (lit ? "win lit" : "win") + '" style="animation-delay:' + ((r * 6 + c) * 0.6).toFixed(1) + 's" x="' + (420 + c * 16) + '" y="' + (122 + r * 14) + '" width="9" height="8" rx="1.5"/>';
    }
  }

  var skyline =
    '<svg class="skyline" viewBox="0 0 720 200" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="skSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff9e7a"/></linearGradient>' +
        '<linearGradient id="skHill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccfb"/><stop offset="1" stop-color="#e4e3ff"/></linearGradient>' +
        '<linearGradient id="skHill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ea4f5"/><stop offset="1" stop-color="#c3c5fb"/></linearGradient>' +
      "</defs>" +
      '<circle cx="600" cy="62" r="30" fill="url(#skSun)" opacity=".9"/>' +
      '<g class="cloud c1" fill="#fff" opacity=".85"><rect x="430" y="34" width="70" height="16" rx="8"/><rect x="446" y="24" width="34" height="18" rx="9"/></g>' +
      '<g class="cloud c2" fill="#fff" opacity=".7"><rect x="230" y="52" width="56" height="13" rx="6.5"/><rect x="244" y="44" width="26" height="14" rx="7"/></g>' +
      // Trikuta: three peaks
      '<path d="M150 200 L250 110 L285 132 L330 84 L372 128 L410 100 L520 200 Z" fill="url(#skHill1)"/>' +
      '<path d="M0 200 L0 150 Q60 120 120 138 T260 130 Q340 118 400 146 T560 134 Q640 126 720 150 L720 200 Z" fill="url(#skHill2)"/>' +
      // temple spires (shikhara)
      '<g fill="#7b80e6">' +
        '<path d="M206 176 L206 140 Q214 112 222 98 Q230 112 238 140 L238 176 Z"/>' +
        '<path d="M190 176 L190 152 Q196 136 202 128 Q208 136 214 152 L214 176 Z"/>' +
        '<path d="M232 176 L232 154 Q238 140 244 132 Q250 140 256 154 L256 176 Z"/>' +
        '<rect x="186" y="170" width="74" height="10" rx="2"/>' +
      "</g>" +
      '<g class="flag"><path d="M222 98 V84" stroke="#7b80e6" stroke-width="1.6"/><path class="flag-cloth" d="M222 84 L234 88 L222 92 Z" fill="#f59e3b"/></g>' +
      // campus block
      '<rect x="410" y="112" width="110" height="68" rx="4" fill="#5b60d8"/>' +
      '<rect x="452" y="98" width="26" height="16" rx="3" fill="#5b60d8"/>' +
      '<g fill="#8f93ee">' + windows + "</g>" +
      // fest lights
      '<path d="M300 92 Q480 124 660 92" stroke="#8187e6" stroke-width="1.2" fill="none"/>' + bulbs +
      // chai stall
      '<g class="stall">' +
        '<rect x="572" y="150" width="78" height="30" rx="3" fill="#ffffff"/>' +
        '<path d="M564 150 L572 128 H650 L658 150 Z" fill="#f59e3b"/>' +
        '<path d="M580 128 L575 150 M596 128 L594 150 M612 128 L612 150 M628 128 L630 150 M644 128 L649 150" stroke="#ffffff" stroke-width="6" opacity=".55"/>' +
        '<rect x="568" y="148" width="86" height="4" rx="2" fill="#e0861d"/>' +
        '<text x="611" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#5b60d8" font-family="system-ui, sans-serif">CHAI</text>' +
        '<rect x="596" y="138" width="10" height="9" rx="2" fill="#ffffff"/>' +
        '<path class="steam s1" d="M599 136 q-3 -5 0 -9 q3 -4 0 -8" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<path class="steam s2" d="M604 136 q3 -5 0 -9 q-3 -4 0 -8" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      "</g>" +
      '<rect x="0" y="180" width="720" height="20" fill="#e9e8ff"/>' +
      '<path d="M0 186 H720" stroke="#d5d3fb" stroke-width="1" stroke-dasharray="14 10"/>' +
    "</svg>";

  /* Munim, the deal manager. Suit, round glasses, clipboard, a serious brow. */
  var mascot =
    '<svg class="m-svg" viewBox="0 0 64 90" aria-hidden="true">' +
      '<ellipse class="m-shadow" cx="32" cy="86.5" rx="15" ry="3" fill="rgba(30,34,80,.16)"/>' +
      '<g class="m-all">' +
        '<g class="m-leg m-leg-l"><rect x="23.5" y="58" width="7" height="22" rx="3" fill="#262c55"/><path d="M20.5 79.5h10.5v4H20a2 2 0 0 1 .5-4z" fill="#15172a"/></g>' +
        '<g class="m-leg m-leg-r"><rect x="33.5" y="58" width="7" height="22" rx="3" fill="#262c55"/><path d="M33 79.5h10.5a2 2 0 0 1 .5 4H33z" fill="#15172a"/></g>' +
        '<g class="m-arm m-arm-l"><rect x="15" y="38" width="6.5" height="17" rx="3.2" fill="#323b86"/><circle cx="18.3" cy="55.5" r="3" fill="#f1c39b"/>' +
          '<g class="m-board"><rect x="9" y="47" width="11" height="14" rx="1.6" fill="#ffffff" stroke="#c9cde4" stroke-width="1"/><rect x="12" y="45.6" width="5" height="2.6" rx="1" fill="#f2a516"/><path d="M11.5 52h6M11.5 55h6M11.5 58h4" stroke="#9aa0c8" stroke-width=".9"/></g></g>' +
        '<path d="M17.5 43 q0-7 7-8 h15 q7 1 7 8 v18 h-29z" fill="#3a44a0"/>' +
        '<path d="M26.5 34.5 h11 l-5.5 11z" fill="#ffffff"/>' +
        '<path d="M31 37 h2 l1.6 3 -1.6 11 h-2 l-1.6-11z" fill="#f2a516"/>' +
        '<path d="M26.5 34.5 l5.5 11 -7.2-2.6z" fill="#2b3482"/><path d="M37.5 34.5 l-5.5 11 7.2-2.6z" fill="#2b3482"/>' +
        '<path d="M40 44 l4 0 -1 2.4z" fill="#ffffff"/>' +
        '<g class="m-arm m-arm-r"><rect x="42.5" y="38" width="6.5" height="17" rx="3.2" fill="#323b86"/><circle cx="45.8" cy="55.5" r="3" fill="#f1c39b"/></g>' +
        '<rect x="29" y="29" width="6" height="7" rx="2" fill="#e8b48b"/>' +
        '<g class="m-head">' +
          '<circle cx="18.5" cy="21" r="3" fill="#eab48c"/><circle cx="45.5" cy="21" r="3" fill="#eab48c"/>' +
          '<circle cx="32" cy="19.5" r="14" fill="#f3c9a1"/>' +
          '<path d="M17.6 18 q0-13.5 14.4-13.5 q14.2 0 14.4 12.6 q-3.4-5.2-9-5.6 q-2.2 3-9.4 3.4 q-6.6.4-10.4 3.1z" fill="#232637"/>' +
          '<path class="m-brow" d="M22.2 14.6 l6.6 -.9 M35.2 13.7 l6.6 .9" stroke="#232637" stroke-width="1.7" stroke-linecap="round"/>' +
          '<g class="m-eyes" fill="#1b1e2e"><circle cx="26" cy="20.6" r="1.45"/><circle cx="38" cy="20.6" r="1.45"/></g>' +
          '<g stroke="#1b1e2e" stroke-width="1.5" fill="rgba(255,255,255,.28)"><circle cx="26" cy="20.5" r="4.7"/><circle cx="38" cy="20.5" r="4.7"/><path d="M30.7 20.2h2.6" fill="none"/></g>' +
          '<path class="m-mouth" d="M28.6 27.2 q3.4 2.2 6.8 0" stroke="#8a4b3a" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
          '<circle cx="23" cy="25.6" r="1.6" fill="#f2a08a" opacity=".45"/><circle cx="41" cy="25.6" r="1.6" fill="#f2a08a" opacity=".45"/>' +
        "</g>" +
      "</g>" +
    "</svg>";

  window.ART = { icons: icons, nodeIcon: nodeIcon, panelIcon: panelIcon, skyline: skyline, mascot: mascot };
})();
