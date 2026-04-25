const { app, BrowserWindow } = require("electron");
const http = require("node:http");
const path = require("node:path");
const serveHandler = require("serve-handler");

function getOutDir() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, "out");
  }
  return path.join(__dirname, "..", "out");
}

/** @type {import('node:http').Server | undefined} */
let server;

function startStaticServer(outDir) {
  return new Promise((resolve, reject) => {
    const handler = (req, res) =>
      serveHandler(req, res, {
        public: outDir,
        cleanUrls: true,
      });
    const s = http.createServer(handler);
    s.listen(0, "127.0.0.1", (err) => {
      if (err) return reject(err);
      server = s;
      const addr = s.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      resolve(port);
    });
  });
}

async function createWindow(port) {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: "#f5f1ea",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  await win.loadURL(`http://127.0.0.1:${port}/`);
}

app.whenReady().then(async () => {
  const outDir = getOutDir();
  const port = await startStaticServer(outDir);
  await createWindow(port);

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow(port).catch(console.error);
    }
  });
});

app.on("window-all-closed", () => {
  if (server) {
    server.close();
    server = undefined;
  }
  app.quit();
});
