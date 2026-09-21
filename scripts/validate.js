// Validación de las notas de knowledge/ (sin dependencias). Uso: node scripts/validate.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'knowledge');
const REQUIRED = ['tema', 'tipo', 'cliente', 'proyecto', 'fecha', 'fuente', 'informe', 'canal', 'asunto', 'participantes'];
const FORBIDDEN = [
  [/[【】]/, 'marcador de cita 【 】'],
  [/\[\^?\d+\]/, 'nota al pie o referencia [1]'],
  [/sharepoint\.com|teams\.microsoft\.com\/l\/|outlook\.office(365)?\.com/i, 'enlace interno de Microsoft 365'],
  [/<\/?(sup|cite|div|span|a|br)\b/i, 'etiqueta HTML'],
];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
  });

if (!fs.existsSync(ROOT)) {
  console.log('No hay carpeta knowledge/: nada que validar');
  process.exit(0);
}

const errors = [];
const warnings = [];
const files = walk(ROOT);

for (const file of files) {
  const rel = path.relative(path.join(__dirname, '..'), file).split(path.sep).join('/');
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) {
    errors.push(`${rel}: falta el bloque de metadatos`);
    continue;
  }
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const k of REQUIRED) if (!(k in meta)) errors.push(`${rel}: falta la clave "${k}"`);
  if (meta.fecha && !/^\d{4}-\d{2}-\d{2}$/.test(meta.fecha)) errors.push(`${rel}: fecha no válida "${meta.fecha}"`);

  const base = path.basename(file);
  if (meta.fecha && !base.startsWith(meta.fecha + '-')) errors.push(`${rel}: el nombre del fichero no empieza por la fecha ${meta.fecha}`);

  const parts = rel.split('/');
  if (parts.length !== 4) errors.push(`${rel}: la ruta debe ser knowledge/<cliente>/<proyecto>/<fichero>.md`);

  for (const [re, label] of FORBIDDEN) if (re.test(text)) errors.push(`${rel}: contiene ${label}`);
  if (/"\[no consta\]"/.test(m[1]) && /proyecto: "\[no consta\]"/.test(m[1])) warnings.push(`${rel}: proyecto sin asignar`);
}

console.log(`${files.length} notas revisadas`);
for (const w of warnings) console.log(`AVISO  ${w}`);
for (const e of errors) console.log(`ERROR  ${e}`);
if (errors.length) process.exit(1);
console.log('OK');
