import fs from 'node:fs';
import path from 'node:path';

const themeDir = path.resolve(process.cwd(), 'shopify-theme');
const requiredDirs = ['assets', 'blocks', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates'];
const requiredFiles = [
  'layout/theme.liquid',
  'config/settings_schema.json',
  'config/settings_data.json',
  'locales/en.default.json',
  'locales/bn.json',
  'sections/header-group.json',
  'sections/footer-group.json',
  'templates/index.json',
  'templates/product.json',
  'templates/collection.json',
  'templates/list-collections.json',
  'templates/cart.json',
  'templates/search.json',
  'templates/page.json',
  'templates/page.contact.json',
  'templates/page.brands.json',
  'templates/page.brand-farizas-territory.json',
  'templates/page.about.json',
  'templates/page.campaign.json',
  'templates/404.json',
  'templates/password.json',
  'assets/fabrician-tokens.css',
  'assets/fabrician-flagship.css',
  'assets/fabrician-living-gallery.js',
  'assets/fabrician-official-logo.png',
  'assets/farizas-territory-logo.webp',
  'sections/fabrician-hero.liquid',
];

const errors = [];

for (const dir of requiredDirs) {
  if (!fs.existsSync(path.join(themeDir, dir))) {
    errors.push(`Missing required directory: ${dir}`);
  }
}

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(themeDir, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

function stripJsonComments(raw) {
  return raw.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '').replace(/^\s*\/\/.*$/gm, '');
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const allFiles = walk(themeDir);
const jsonFiles = allFiles.filter((f) => f.endsWith('.json'));

for (const jf of jsonFiles) {
  const raw = fs.readFileSync(jf, 'utf8');
  try {
    JSON.parse(stripJsonComments(raw));
  } catch (err) {
    errors.push(`Invalid JSON in ${path.relative(themeDir, jf)}: ${err.message}`);
  }
}

// Verify template & section-group -> section & block references
const sectionNames = new Set(
  fs.readdirSync(path.join(themeDir, 'sections')).filter((f) => f.endsWith('.liquid')).map((f) => f.replace(/\.liquid$/, '')),
);
const blockNames = new Set(
  fs.readdirSync(path.join(themeDir, 'blocks')).map((f) => f.replace(/\.liquid$/, '')),
);

const jsonTargets = [
  ...fs.readdirSync(path.join(themeDir, 'templates')).filter((f) => f.endsWith('.json')).map((f) => path.join('templates', f)),
  'sections/header-group.json',
  'sections/footer-group.json',
];

for (const tf of jsonTargets) {
  const parsed = JSON.parse(stripJsonComments(fs.readFileSync(path.join(themeDir, tf), 'utf8')));
  for (const [secKey, sec] of Object.entries(parsed.sections || {})) {
    if (!sectionNames.has(sec.type)) {
      errors.push(`${tf} section "${secKey}" references missing section "${sec.type}"`);
    }
    for (const [blkKey, blk] of Object.entries(sec.blocks || {})) {
      if (blk.type && !blk.type.startsWith('@') && !blockNames.has(blk.type)) {
        const secPath = path.join(themeDir, 'sections', `${sec.type}.liquid`);
        const secSrc = fs.existsSync(secPath) ? fs.readFileSync(secPath, 'utf8') : '';
        if (!secSrc.includes(`"type": "${blk.type}"`)) {
          errors.push(`${tf} block "${blkKey}" references unknown block type "${blk.type}"`);
        }
      }
    }
  }
}

// Verify layout/theme.liquid objects
const themeLiquid = fs.readFileSync(path.join(themeDir, 'layout/theme.liquid'), 'utf8');
if (!themeLiquid.includes('content_for_header') || !themeLiquid.includes('content_for_layout')) {
  errors.push('layout/theme.liquid must include content_for_header and content_for_layout');
}

// Verify locale parity
const enLoc = JSON.parse(stripJsonComments(fs.readFileSync(path.join(themeDir, 'locales/en.default.json'), 'utf8')));
const bnLoc = JSON.parse(stripJsonComments(fs.readFileSync(path.join(themeDir, 'locales/bn.json'), 'utf8')));
for (const k of Object.keys(enLoc.fabrician || {})) {
  if (!bnLoc.fabrician || !bnLoc.fabrician[k]) {
    errors.push(`locales/bn.json missing fabrician.${k}`);
  }
}

// Verify new Fabrician keys in every shipped storefront locale.
for (const f of fs.readdirSync(path.join(themeDir, 'locales'))) {
  if (!f.endsWith('.json') || f.endsWith('.schema.json')) continue;
  const loc = JSON.parse(stripJsonComments(fs.readFileSync(path.join(themeDir, 'locales', f), 'utf8')));
  for (const k of Object.keys(enLoc.fabrician || {})) {
    if (typeof loc.fabrician?.[k] !== 'string' || !loc.fabrician[k]) errors.push(f + ' missing fabrician.' + k);
  }
}
for (const file of allFiles.filter(f => /\/fabrician-[^/]+\.liquid$/.test(f))) {
  const src = fs.readFileSync(file, 'utf8');
  if (/\{\{[^}]*\?\s*['"]/.test(src)) errors.push('Possible unsupported Liquid ternary: ' + path.relative(themeDir, file));
}

// Security hygiene: check for hardcoded Admin/Meta tokens or .DS_Store
const secretRegex = /(shpat_[a-zA-Z0-9]{20,}|EAA[a-zA-Z0-9]{30,})/;
for (const file of allFiles) {
  if (path.basename(file) === '.DS_Store') {
    errors.push(`Forbidden metadata file found: ${path.relative(themeDir, file)}`);
  }
  if (/\.(liquid|js|json|css)$/.test(file)) {
    const content = fs.readFileSync(file, 'utf8');
    if (secretRegex.test(content)) {
      errors.push(`Potential secret token detected in ${path.relative(themeDir, file)}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Shopify theme validation failed:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`Shopify theme validation passed (${allFiles.length} files, ${jsonFiles.length} JSON configs verified).`);
