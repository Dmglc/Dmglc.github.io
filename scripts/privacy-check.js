// Automated privacy gate (run before any commit or push)
// Pass personal/cross-identity blocklist via PRIVATE_WORDS env var (or GitHub Actions Secret), NEVER hardcode inside repo.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const EXT_OK = new Set([".html", ".css", ".js", ".xml", ".txt", ".json", ".svg", ".md"]);
const SKIP_DIRS = new Set([".git", "node_modules"]);

const PATTERNS = [
  { name: "email", re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi },
  { name: "phone", re: /\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g },
  { name: "em_dash", re: /\u2014/g },
];

const extraWords = (process.env.PRIVATE_WORDS || "")
  .split(",")
  .map((w) => w.trim())
  .filter(Boolean);

let hits = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (EXT_OK.has(path.extname(entry.name).toLowerCase())) {
      const text = fs.readFileSync(full, "utf8");
      const rel = path.relative(ROOT, full);
      for (const p of PATTERNS) {
        const matches = text.match(p.re);
        if (matches) {
          console.error(`[FAIL] ${rel}: matched ${p.name} -> ${matches.join(", ")}`);
          hits += matches.length;
        }
      }
      for (const w of extraWords) {
        const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (new RegExp(escaped, "i").test(text)) {
          console.error(`[FAIL] ${rel}: matched PRIVATE_WORDS entry`);
          hits += 1;
        }
      }
    }
  }
}

walk(ROOT);
if (hits > 0) {
  console.error(`Privacy check FAILED with ${hits} hit(s).`);
  process.exit(1);
}
console.log(`Privacy check PASSED (0 hits; PRIVATE_WORDS terms checked: ${extraWords.length}).`);
