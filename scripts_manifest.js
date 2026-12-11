// Beim Bauen: Prüfsummen aller Code-Dateien des Spiels -> manifest.json (liegt geschützt in app.asar)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, 'game'), out = {};
for (const f of fs.readdirSync(root)) { if (!/\.(js|html|json)$/.test(f)) continue;
  out[f] = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex'); }
fs.writeFileSync(path.join(__dirname, 'manifest.json'), JSON.stringify(out, null, 1));
console.log('manifest:', Object.keys(out).length, 'Dateien');
