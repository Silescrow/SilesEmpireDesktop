// Beim Bauen: Spieldateien in Packdateien (.pak) bündeln – wie bei großen Studios.
// Format: "SEPAK1" + 4 Byte Länge des Inhaltsverzeichnisses + JSON {pfad:[start,länge]} + Daten
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, 'game'), out = path.join(__dirname, 'pak');
fs.mkdirSync(out, { recursive: true });
function walk(d, base = '') { let r = []; for (const f of fs.readdirSync(d)) { const p = path.join(d, f), rel = base ? base + '/' + f : f;
  if (fs.statSync(p).isDirectory()) r = r.concat(walk(p, rel)); else r.push(rel); } return r; }
const all = walk(root).filter(f => !f.startsWith('.git'));
const group = f => f.startsWith('models_hd/') ? 'HD_Models' : f.startsWith('models/antike/') ? 'Antiquity' : (f.startsWith('models/') || f.startsWith('ui/')) ? 'StoneAge' : 'Core';
const packs = {}; for (const f of all) (packs[group(f)] = packs[group(f)] || []).push(f);
const man = {};
for (const [name, files] of Object.entries(packs)) {
  const idx = {}; let off = 0; for (const f of files) { const n = fs.statSync(path.join(root, f)).size; idx[f] = [off, n]; off += n; }
  const head = Buffer.from(JSON.stringify(idx)), pre = Buffer.alloc(10); pre.write('SEPAK1', 0, 'ascii'); pre.writeUInt32LE(head.length, 6);
  const file = path.join(out, name + '.pak'), fd = fs.openSync(file, 'w'); fs.writeSync(fd, pre); fs.writeSync(fd, head);
  for (const f of files) fs.writeSync(fd, fs.readFileSync(path.join(root, f)));
  fs.closeSync(fd);
  console.log(name + '.pak', files.length, 'Dateien', (fs.statSync(file).size / 1048576).toFixed(0), 'MB');
  if (name === 'Core') man['Core.pak'] = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');   // Echtheits-Prüfung
}
fs.writeFileSync(path.join(__dirname, 'manifest.json'), JSON.stringify(man));
