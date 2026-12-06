import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..', 'src');
const LAYERS = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'];
const SLICED = new Set(['entities', 'features', 'widgets', 'pages']);
const IMPORT = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g;

type Place = { layer: string; slice: string | null; rest: string[] };

const show = (file: string) => relative(ROOT, file).split(sep).join('/');

function placeOf(file: string): Place | null {
  const parts = relative(ROOT, file).split(sep);
  const layer = parts[0];
  if (!LAYERS.includes(layer)) return null;
  if (!SLICED.has(layer)) return { layer, slice: null, rest: parts.slice(1) };
  return { layer, slice: parts[1] ?? null, rest: parts.slice(2) };
}

const errors: string[] = [];

for (const layer of SLICED) {
  const dir = join(ROOT, layer);
  if (!existsSync(dir)) continue;
  for (const slice of readdirSync(dir)) {
    if (statSync(join(dir, slice)).isDirectory() && !existsSync(join(dir, slice, 'index.ts'))) {
      errors.push(`${layer}/${slice}: нет index.ts с публичным API`);
    }
  }
}

const files = readdirSync(ROOT, { recursive: true, encoding: 'utf8' })
  .filter((name) => /\.tsx?$/.test(name))
  .map((name) => join(ROOT, name));

for (const file of files) {
  const from = placeOf(file);
  if (!from) {
    errors.push(`${show(file)}: файл вне слоёв ${LAYERS.join(', ')}`);
    continue;
  }
  for (const match of readFileSync(file, 'utf8').matchAll(IMPORT)) {
    const spec = match[1] ?? match[2] ?? match[3];
    const external = !spec.startsWith('@/') && !spec.startsWith('.');
    if (external) continue;
    const to = placeOf(spec.startsWith('@/') ? join(ROOT, spec.slice(2)) : resolve(dirname(file), spec));
    const where = `${show(file)}: '${spec}'`;
    if (!to) {
      errors.push(`${where}: путь вне слоёв`);
      continue;
    }
    if (from.layer === to.layer && from.slice === to.slice) {
      if (spec.startsWith('@/') && from.slice) errors.push(`${where}: внутри своего слайса нужен относительный путь`);
      continue;
    }
    const up = LAYERS.indexOf(to.layer) - LAYERS.indexOf(from.layer);
    if (up > 0) errors.push(`${where}: слой ${from.layer} не может брать из слоя выше (${to.layer})`);
    else if (up === 0 && from.layer !== 'shared') errors.push(`${where}: соседний слайс того же слоя (${to.layer}/${to.slice})`);
    else if (to.slice && to.rest.length > 0 && !/^index(\.tsx?)?$/.test(to.rest.join('/'))) {
      errors.push(`${where}: слайс ${to.layer}/${to.slice} подключается только через его index.ts`);
    }
  }
}

if (errors.length) {
  console.error(`FSD: ${errors.length} нарушений`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}
console.log(`FSD: нарушений нет, файлов ${files.length}`);
