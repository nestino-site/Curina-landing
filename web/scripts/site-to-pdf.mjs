/**
 * Export public site pages to one merged PDF (printBackground, A4).
 * Prepends a cover + table of contents with page numbers.
 *
 * Usage:
 *   1) From `web/`: npm run dev   (in another terminal), then:
 *      node scripts/site-to-pdf.mjs
 *   Or one-shot (starts Next on :3000, then exports):
 *      node scripts/site-to-pdf.mjs --serve
 *
 * Output: ~/Desktop/Curina-site-YYYY-MM-DD.pdf
 *
 * Env: BASE_URL (default http://127.0.0.1:3000), PDF_OUT (override path)
 */
import { spawn } from "node:child_process";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const webRoot = join(__dirname, "..");

/** Public routes in reading order (private / JWT routes are skipped). */
const STATIC_ROUTES = [
  "/",
  "/philosophy",
  "/principles",
  "/system",
  "/impact",
  "/studio",
  "/journal",
  "/legal/privacy",
  "/viewing",
];

async function waitForHttpOk(url, maxMs = 180_000) {
  const start = Date.now();
  while (Date.now() - start < maxMs) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.ok || res.status === 404) return;
    } catch {
      /* retry */
    }
    await delay(800);
  }
  throw new Error(`Could not reach ${url} within ${maxMs}ms`);
}

async function discoverJournalSlugs(baseOrigin, page) {
  try {
    await page.goto(`${baseOrigin}/journal`, { waitUntil: "networkidle", timeout: 90_000 });
    await page.evaluate(() => document.fonts.ready);
    await delay(400);
    const hrefs = await page
      .$$eval("a[href^=\"/journal/\"]", (anchors) =>
        [...new Set(anchors.map((a) => a.getAttribute("href")).filter(Boolean))],
      )
      .catch(() => []);
    return hrefs
      .map((h) => (String(h).startsWith("http") ? new URL(h).pathname : h))
      .filter((p) => p && p !== "/journal" && !p.includes("/journal?"));
  } catch {
    return [];
  }
}

function routeLabel(pathname) {
  if (pathname === "/") return "Home";
  const map = {
    "/philosophy": "Philosophy",
    "/principles": "Principles",
    "/system": "System",
    "/impact": "Impact",
    "/studio": "Studio",
    "/journal": "Journal",
    "/legal/privacy": "Privacy",
    "/viewing": "Private viewing",
  };
  if (map[pathname]) return map[pathname];
  if (pathname.startsWith("/journal/")) return pathname.replace("/journal/", "Journal · ");
  return pathname;
}

async function buildTocPdf(sections, frontCount) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4 pt
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const margin = 48;
  let y = page.getHeight() - margin;

  page.drawText("Curina", { x: margin, y, size: 22, font: bold, color: rgb(0.12, 0.12, 0.12) });
  y -= 36;
  page.drawText("Site export — interactive links inside each section where the HTML provides them.", {
    x: margin,
    y,
    size: 10,
    font,
    color: rgb(0.35, 0.35, 0.35),
    maxWidth: page.getWidth() - margin * 2,
    lineHeight: 14,
  });
  y -= 28;
  page.drawText("فهرست مطالب / Table of contents", {
    x: margin,
    y,
    size: 12,
    font: bold,
    color: rgb(0.12, 0.12, 0.12),
  });
  y -= 28;

  for (const { label, page: pageNum } of sections) {
    const line = `${label}`;
    const dots = " . ";
    const num = String(pageNum);
    const maxW = page.getWidth() - margin * 2;
    page.drawText(line, {
      x: margin,
      y,
      size: 10,
      font,
      color: rgb(0.2, 0.2, 0.2),
      maxWidth: maxW - 40,
    });
    page.drawText(num, {
      x: page.getWidth() - margin - font.widthOfTextAtSize(num, 10),
      y,
      size: 10,
      font,
      color: rgb(0.2, 0.2, 0.2),
    });
    y -= 16;
    if (y < margin + 40) {
      /* one TOC page only — truncate with note */
      page.drawText("…", { x: margin, y: margin, size: 10, font });
      break;
    }
  }

  page.drawText(`Printed content starts on page ${frontCount + 1}.`, {
    x: margin,
    y: margin,
    size: 9,
    font,
    color: rgb(0.45, 0.45, 0.45),
  });

  return doc;
}

async function main() {
  const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
  const serve = process.argv.includes("--serve");
  let child;

  if (serve) {
    const cmd = process.platform === "win32" ? "npx.cmd" : "npx";
    child = spawn(cmd, ["next", "dev", "--turbopack", "-p", "3000"], {
      cwd: webRoot,
      stdio: "inherit",
      env: { ...process.env },
    });
    await waitForHttpOk(`${base}/`);
  }

  const defaultOut = join(
    homedir(),
    "Desktop",
    `Curina-site-${new Date().toISOString().slice(0, 10)}.pdf`,
  );
  const outPath = process.env.PDF_OUT || defaultOut;

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    const journalSlugs = await discoverJournalSlugs(base, page);
    const journalRoutes = [...new Set(journalSlugs)].sort();

    const ordered = [];
    for (const r of STATIC_ROUTES) {
      if (!ordered.includes(r)) ordered.push(r);
    }
    for (const r of journalRoutes) {
      if (!ordered.includes(r)) ordered.push(r);
    }

    const body = await PDFDocument.create();
    const sectionPageStarts = [];

    for (const route of ordered) {
      const url = `${base}${route}`;
      const before = body.getPageCount();
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 120_000 });
        await page.evaluate(() => document.fonts.ready);
        await delay(600);
        const buf = await page.pdf({
          format: "A4",
          printBackground: true,
          margin: { top: "10mm", right: "12mm", bottom: "12mm", left: "12mm" },
          tagged: true,
        });
        const part = await PDFDocument.load(buf);
        const copied = await body.copyPages(part, part.getPageIndices());
        copied.forEach((p) => body.addPage(p));
      } catch (e) {
        console.warn(`Skip ${route}:`, e?.message || e);
        continue;
      }
      if (body.getPageCount() > before) {
        sectionPageStarts.push({ route, label: routeLabel(route), start1: before + 1 });
      }
    }

    const tocSections = sectionPageStarts.map((s) => ({
      label: s.label,
      page: 2 + s.start1,
    }));
    const FRONT_PAGE_COUNT = 2;
    const tocDoc = await buildTocPdf(tocSections, FRONT_PAGE_COUNT);

    const cover = await PDFDocument.create();
    const cPage = cover.addPage([595.28, 841.89]);
    const cBold = await cover.embedFont(StandardFonts.HelveticaBold);
    const cFont = await cover.embedFont(StandardFonts.Helvetica);
    cPage.drawText("Curina", { x: 48, y: cPage.getHeight() - 120, size: 28, font: cBold, color: rgb(0.1, 0.1, 0.1) });
    cPage.drawText("Full-site PDF export", { x: 48, y: cPage.getHeight() - 165, size: 12, font: cFont, color: rgb(0.3, 0.3, 0.3) });
    cPage.drawText(`Source: ${base}`, { x: 48, y: cPage.getHeight() - 195, size: 10, font: cFont, color: rgb(0.4, 0.4, 0.4) });
    cPage.drawText(new Date().toISOString().slice(0, 10), { x: 48, y: 72, size: 9, font: cFont, color: rgb(0.5, 0.5, 0.5) });

    const finalDoc = await PDFDocument.create();
    for (const p of await finalDoc.copyPages(cover, cover.getPageIndices())) finalDoc.addPage(p);
    for (const p of await finalDoc.copyPages(tocDoc, tocDoc.getPageIndices())) finalDoc.addPage(p);
    for (const p of await finalDoc.copyPages(body, body.getPageIndices())) finalDoc.addPage(p);

    const bytes = await finalDoc.save();
    const fs = await import("node:fs/promises");
    await fs.mkdir(dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, bytes);

    console.log(`Wrote ${outPath} (${finalDoc.getPageCount()} pages)`);
  } finally {
    await browser?.close().catch(() => {});
    if (child && !child.killed) {
      child.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
