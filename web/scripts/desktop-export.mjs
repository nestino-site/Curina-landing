/**
 * Static export for the Electron desktop bundle: temporarily removes App Router
 * API routes and the dynamic OG icon (incompatible with `output: "export"`),
 * then restores them after `next build`.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const webRoot = join(__dirname, "..");
const tmpRoot = join(webRoot, ".desktop-export-tmp");
const apiPath = join(webRoot, "src/app/api");
const apiBackup = join(tmpRoot, "api");
const privatePath = join(webRoot, "src/app/private");
const privateBackup = join(tmpRoot, "private");
const iconTsx = join(webRoot, "src/app/icon.tsx");
const iconBackup = join(tmpRoot, "icon.tsx");
const iconPng = join(webRoot, "src/app/icon.png");

/** 1×1 PNG placeholder for export builds */
const MINI_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

let apiMoved = false;
let privateMoved = false;
let iconMoved = false;
let iconPngWritten = false;

function restore() {
  if (iconPngWritten && existsSync(iconPng)) {
    unlinkSync(iconPng);
    iconPngWritten = false;
  }
  if (iconMoved && existsSync(iconBackup)) {
    renameSync(iconBackup, iconTsx);
    iconMoved = false;
  }
  if (privateMoved && existsSync(privateBackup)) {
    renameSync(privateBackup, privatePath);
    privateMoved = false;
  }
  if (apiMoved && existsSync(apiBackup)) {
    renameSync(apiBackup, apiPath);
    apiMoved = false;
  }
}

try {
  mkdirSync(tmpRoot, { recursive: true });

  if (existsSync(apiPath)) {
    if (existsSync(apiBackup)) rmSync(apiBackup, { recursive: true });
    renameSync(apiPath, apiBackup);
    apiMoved = true;
  }

  if (existsSync(privatePath)) {
    if (existsSync(privateBackup)) rmSync(privateBackup, { recursive: true });
    renameSync(privatePath, privateBackup);
    privateMoved = true;
  }

  if (existsSync(iconTsx)) {
    if (existsSync(iconBackup)) rmSync(iconBackup);
    renameSync(iconTsx, iconBackup);
    iconMoved = true;
  }

  writeFileSync(iconPng, MINI_PNG);
  iconPngWritten = true;

  const cmd = process.platform === "win32" ? "npx.cmd" : "npx";
  const result = spawnSync(cmd, ["next", "build"], {
    cwd: webRoot,
    env: { ...process.env, CURINA_DESKTOP_EXPORT: "1" },
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
} finally {
  restore();
}
