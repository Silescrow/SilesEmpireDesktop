// Siles Empire – PC-Fassung (Electron)
// Startet einen kleinen lokalen Server für die Spieldateien und öffnet das Spiel im Vollbild.
// Grafik: Ultra – Original-3D-Modelle aus game/models_hd (fehlt eins, nimmt das Spiel das normale).
const { app, BrowserWindow, Menu } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json', '.css':'text/css',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml', '.glb':'model/gltf-binary',
  '.mp3':'audio/mpeg', '.ogg':'audio/ogg', '.wav':'audio/wav', '.txt':'text/plain; charset=utf-8', '.ico':'image/x-icon', '.woff2':'font/woff2' };

// Spieldaten liegen wie bei großen Spielen in einem eigenen Ordner neben der .exe
function gameDir(){ return app.isPackaged ? path.join(path.dirname(process.execPath), 'Spieldaten') : path.join(__dirname, 'game'); }

// Echtheits-Prüfung: wurden Code-Dateien verändert? Dann bleibt nur das Online-Spiel gesperrt.
function isModded(){ try { const man = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));
    for (const [f, h] of Object.entries(man)) { const p = path.join(gameDir(), f);
      if (!fs.existsSync(p) || crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex') !== h) return true; }
    return false; } catch (e) { return !app.isPackaged ? false : true; } }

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
    icon: path.join(__dirname, 'installer', 'icon.ico'),
    webPreferences: { contextIsolation: true, backgroundThrottling: false, preload: path.join(__dirname, 'preload.js'),
      additionalArguments: isModded() ? ['--se-modded=1'] : [] } });
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen()); });
  win.loadURL('http://127.0.0.1:' + port + '/index.html?hd=1');
});
app.on('window-all-closed', () => app.quit());
