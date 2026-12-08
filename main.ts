import { mkdirSync, writeFileSync } from "node:fs";

// BTC call for tomorrow (researched Tue 2026-12-08, ~01:00 WAT):
// BTC ~$47,500 after an 8% short-covering bounce off Saturday's $40,875 low,
// rejected at $48,420 resistance, still -22% over five days and below every
// weekly moving average, with spot ETF flows -$1.38B in December. The FOMC
// decision lands Wed Dec 9 at 2:00 p.m. ET with a new dot plot; the September
// dot plot's 4.1% end-2026 median sits above the 3.75-4.00% range, so a
// hawkish hold should unwind the bounce. Target $43,400 (near the Dec 7 low);
// dead on a daily close above $50,000.
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
const date = tomorrow.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "Africa/Lagos",
});
const entry =
  `Tomorrow, ${date}, BTC drops to $43,400 as the Fed's 2:00 p.m. ET rate decision and dot plot deliver a hawkish hold that unwinds the weekend's short-covering bounce. ` +
  `The call is dead if BTC closes above $50,000.`;
// Guard: the judged call must stay a sharp 1–2 sentence call (1–400 chars).
// "p.m." / "a.m." contain periods that are not sentence boundaries.
const sentenceCount = entry
  .replace(/p\.m\./gi, "pm")
  .replace(/a\.m\./gi, "am")
  .split(/[.!?]+/)
  .filter((s) => s.trim().length > 0).length;
if (entry.length < 1 || entry.length > 400 || sentenceCount < 1 || sentenceCount > 2) {
  throw new Error(
    `Invalid entry: ${entry.length} chars, ${sentenceCount} sentences (expected 1–400 chars, 1–2 sentences)`,
  );
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
