var assert = require("node:assert/strict");
var fs = require("node:fs");
var path = require("node:path");

var root = path.join(__dirname, "..");
var style = fs.readFileSync(path.join(root, "apps/web/src/style.css"), "utf8");
var main = fs.readFileSync(path.join(root, "apps/web/src/main.ts"), "utf8");
var board = fs.readFileSync(path.join(root, "apps/web/src/board.ts"), "utf8");
var checks = [];

function check(name, condition) {
  assert.ok(condition, name);
  checks.push(name);
  console.log("PASS " + name);
}

check("console frame is an accessible labeled section", main.includes('className = "radar-console-frame"') && main.includes('aria-labelledby',) && main.includes('id = "radar-console-heading"'));
check("console header exposes tactical instrument labels", main.includes("Tactical display") && main.includes("Targeting grid"));
check("console and board paint surfaces are contained", style.includes("contain: paint") && style.includes("contain: layout paint"));
check("radar sweep keeps a reduced-motion fallback", style.includes("@media (prefers-reduced-motion: reduce)") && style.includes(".board::before") && style.includes("will-change: auto"));
check("forced-colors removes decorative overlays", style.includes(".radar-console-frame::before") && style.includes(".radar-console-frame::after") && style.includes("display: none"));
check("responsive tactical safeguards remain present", style.includes("@media (max-width: 30rem)") && style.includes("@media (max-width: 22rem)") && style.includes(".fleet-ship-cards"));
check("information panels use phosphor surfaces", style.includes(".results-panel") && style.includes(".challenge-history-panel") && style.includes("background: var(--console-surface)"));
check("available grid cells are transparent with phosphor borders", style.includes("--board-cell-available: transparent") && style.includes("--board-cell-available-text: #d8ffe5") && style.includes("--board-cell-border: rgba("));
check("terminal game-over cells reveal the radar surface", style.includes("--board-cell-terminal: transparent") && style.includes("--board-cell-terminal-text: #d8ffe5") && style.includes('.cell[data-state="terminal"]'));
check("cosmos layer adds stars and accessible meteor fallbacks", board.includes('className = "board-cosmos"') && board.includes('setAttribute("aria-hidden", "true")') && style.includes(".board-cosmos::before") && style.includes("@keyframes meteor-flight"));
check("meteor passes remain visible long enough to observe", style.includes("animation: meteor-flight 7s") && style.includes("12%,\n  82%") && style.includes("opacity: 0.95"));
check("mobile layout prioritizes tactical display before results", style.includes(".radar-console-frame {\n    order: 2;") && style.includes(".results-panel {\n    order: 3;"));

console.log("\n" + checks.length + "/" + checks.length + " visual contract checks passed");
