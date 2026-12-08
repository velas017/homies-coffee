/**
 * Checks the built site in a real browser (CLAUDE.md §4 and §5). Unit tests run
 * in jsdom, which has no layout: this is where sizes, positions and colors are
 * measured.
 *
 *   npm run build && npm run start          # in one terminal
 *   npm run check:browser                   # in another (default http://localhost:3000)
 *   npm run check:browser -- http://localhost:3210
 *
 * At 320, 375, 390, 768, 1024, 1280 and 1440 px it checks that:
 *   - nothing sits off screen and the page does not scroll sideways
 *     (element edges are compared with the viewport; scrollWidth alone can miss it)
 *   - every link and button is at least 44 by 44 px
 *   - there is one h1, one main, and no skipped heading level
 *   - every image loaded
 * At 390 and 1440 px it also runs axe with color contrast on, and saves a
 * screenshot to .browser-check/.
 *
 * It drives Chrome over its debugging port with Node's built-in WebSocket, so it
 * needs no extra dependency. Set CHROME_PATH if Chrome is somewhere else.
 */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const ROUTES = ["/", "/a-page-that-does-not-exist"];
const WIDTHS = [320, 375, 390, 768, 1024, 1280, 1440];
const AXE_WIDTHS = [390, 1440];
const MIN_TARGET = 44;
const PORT = 9333;
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = path.join(process.cwd(), ".browser-check");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Runs in the page. Returns a list of problems, each a sentence. */
const PAGE_CHECK = `(() => {
  const vw = document.documentElement.clientWidth;
  const problems = [];
  const label = (el) => {
    const text = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('alt') || '').trim().replace(/\\s+/g, ' ').slice(0, 40);
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' "' + text + '"';
  };
  const shown = (el) => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('.sr-only');
  };

  if (document.documentElement.scrollWidth > vw) problems.push('the page scrolls sideways: ' + document.documentElement.scrollWidth + ' wide in a ' + vw + ' viewport');
  for (const el of document.querySelectorAll('body *')) {
    if (!shown(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 0.5 || r.left < -0.5) problems.push('off screen: ' + label(el) + ' spans ' + Math.round(r.left) + ' to ' + Math.round(r.right) + ' in a ' + vw + ' viewport');
  }
  for (const el of document.querySelectorAll('a[href], button, [role="button"], input, select, textarea, summary')) {
    if (!shown(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < ${MIN_TARGET} - 0.5 || r.height < ${MIN_TARGET} - 0.5) problems.push('target under ${MIN_TARGET}px: ' + label(el) + ' is ' + Math.round(r.width) + ' by ' + Math.round(r.height));
  }
  const h1 = document.querySelectorAll('h1').length, main = document.querySelectorAll('main').length;
  if (h1 !== 1) problems.push('expected one h1, found ' + h1);
  if (main !== 1) problems.push('expected one main, found ' + main);
  let previous = 0;
  for (const h of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
    const level = Number(h.tagName.slice(1));
    if (level - previous > 1) problems.push('heading level skipped: h' + previous + ' to ' + label(h));
    previous = level;
  }
  for (const img of document.querySelectorAll('img')) {
    if (!img.complete || img.naturalWidth === 0) problems.push('image did not load: ' + (img.currentSrc || img.src));
  }
  return problems;
})()`;

const AXE_RUN = `axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })
  .then((r) => r.violations.map((v) => v.id + ' (' + v.impact + '): ' + v.help + ' at ' + v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(', ')))`;

async function connect() {
  let lastError;
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, {
        method: "PUT",
      });
      const target = await response.json();
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((resolve, reject) => {
        ws.onopen = resolve;
        ws.onerror = () => reject(new Error("could not open the debugging socket"));
      });
      return ws;
    } catch (error) {
      lastError = error;
      await sleep(250);
    }
  }
  throw new Error(`Chrome did not start: ${lastError}`);
}

async function main() {
  try {
    const response = await fetch(BASE);
    if (!response.ok) throw new Error(`status ${response.status}`);
  } catch (error) {
    console.error(
      `Cannot reach ${BASE} (${error.message}). Run "npm run build && npm run start" first.`,
    );
    process.exit(2);
  }

  const profile = mkdtempSync(path.join(os.tmpdir(), "homies-browser-check-"));
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--disable-gpu",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const failures = [];

  try {
    const ws = await connect();
    let nextId = 0;
    const pending = new Map();
    const waiters = [];
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const { resolve, reject } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      } else if (message.method) {
        for (const waiter of waiters.filter((w) => w.method === message.method)) {
          waiters.splice(waiters.indexOf(waiter), 1);
          waiter.resolve(message.params);
        }
      }
    };
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    const once = (method) => new Promise((resolve) => waiters.push({ method, resolve }));
    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (result.exceptionDetails) {
        throw new Error(
          result.exceptionDetails.exception?.description ?? result.exceptionDetails.text,
        );
      }
      return result.result.value;
    };

    await send("Page.enable");
    await send("Runtime.enable");
    const axeSource = readFileSync(
      path.join(process.cwd(), "node_modules/axe-core/axe.min.js"),
      "utf8",
    );
    mkdirSync(OUT, { recursive: true });

    for (const route of ROUTES) {
      for (const width of WIDTHS) {
        // Real device-width emulation: a plain window cannot go below about 500px.
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 800,
          deviceScaleFactor: 1,
          mobile: width < 768,
        });
        const loaded = once("Page.loadEventFired");
        await send("Page.navigate", { url: BASE + route });
        await loaded;
        // Scroll through the page, return to the top, then ask every lazy image to
        // load and wait for it. Headless Chrome does not always start a lazy image
        // during a fast scroll, and a cold server takes a moment to resize one.
        await evaluate(
          `(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); await Promise.all([...document.images].map((img) => { img.loading = 'eager'; return img.complete ? null : new Promise((r) => { img.addEventListener('load', r); img.addEventListener('error', r); setTimeout(r, 8000); }); })); await new Promise((r) => setTimeout(r, 300)); })()`,
        );

        const problems = await evaluate(PAGE_CHECK);
        if (AXE_WIDTHS.includes(width)) {
          await evaluate(axeSource);
          problems.push(...(await evaluate(AXE_RUN)).map((v) => `axe: ${v}`));
          const { cssContentSize } = await send("Page.getLayoutMetrics");
          const shot = await send("Page.captureScreenshot", {
            format: "png",
            captureBeyondViewport: true,
            clip: {
              x: 0,
              y: 0,
              width,
              height: Math.ceil(cssContentSize.height),
              scale: 1,
            },
          });
          const name = `${route === "/" ? "home" : "not-found"}-${width}.png`;
          writeFileSync(path.join(OUT, name), Buffer.from(shot.data, "base64"));
        }

        const mark = problems.length === 0 ? "ok  " : "FAIL";
        console.log(
          `${mark} ${route} at ${width}px${AXE_WIDTHS.includes(width) ? " (with axe)" : ""}`,
        );
        for (const problem of problems) {
          console.log(`       ${problem}`);
          failures.push(`${route} at ${width}px: ${problem}`);
        }
      }
    }
    ws.close();
  } finally {
    chrome.kill();
    await sleep(300);
    rmSync(profile, { recursive: true, force: true });
  }

  if (failures.length > 0) {
    console.error(`\n${failures.length} problem(s). Screenshots are in .browser-check/.`);
    process.exit(1);
  }
  console.log(
    `\nAll ${ROUTES.length * WIDTHS.length} checks passed. Screenshots are in .browser-check/.`,
  );
}

await main();
