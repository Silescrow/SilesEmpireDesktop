// Siles Empire – PC-Fassung (Electron)
// Startet einen kleinen lokalen Server für die Spieldateien und öffnet das Spiel im Vollbild.
// Grafik: Ultra – Original-3D-Modelle aus game/models_hd (fehlt eins, nimmt das Spiel das normale).
const { app, BrowserWindow, Menu } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json', '.css':'text/css',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml', '.glb':'model/gltf-binary',
  '.mp3':'audio/mpeg', '.ogg':'audio/ogg', '.wav':'audio/wav', '.txt':'text/plain; charset=utf-8', '.ico':'image/x-icon', '.woff2':'font/woff2' };

function gameDir(){ const p = app.isPackaged ? path.join(process.resourcesPath, 'game') : path.join(__dirname, 'game'); return p; }

function startServer(){ return new Promise(res => {
  const root = gameDir();
  const srv = http.createServer((req, resp) => {
    let u = decodeURIComponent((req.url || '/').split('?')[0]); if (u.endsWith('/')) u += 'index.html';
    const f = path.normalize(path.join(root, u)); if (!f.startsWith(root)) { resp.writeHead(403); return resp.end(); }
    fs.stat(f, (e, st) => { if (e || !st.isFile()) { resp.writeHead(404); return resp.end(); }
      resp.writeHead(200, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size });
      fs.createReadStream(f).pipe(resp); });
  });
  srv.listen(0, '127.0.0.1', () => res(srv.address().port));
}); }

app.whenReady().then(async () => {
  Menu.setApplicationMenu(null);
  const port = await startServer();
  const win = new BrowserWindow({ width: 1600, height: 900, fullscreen: true, backgroundColor: '#0b1130', title: 'Siles Empire',
    webPreferences: { contextIsolation: true, backgroundThrottling: false } });
  win.webContents.on('did-finish-load', () => win.webContents.executeJavaScript('window.SE_DESKTOP=1;'));
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen()); });
  win.loadURL('http://127.0.0.1:' + port + '/index.html?hd=1');
});
app.on('window-all-closed', () => app.quit());
