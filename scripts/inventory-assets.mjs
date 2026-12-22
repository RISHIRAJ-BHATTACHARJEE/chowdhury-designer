import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();

const MANIFEST_SPEC = [
  // Batch 01 (20 photos)
  { id: 'B01-001', expected: 'chowdhury_designer_1782759865_3930396392363301537_58963682247.jpg', type: 'image', group: 'P01', priority: 'B', note: 'Rectangular warm-lit false ceiling; modern minimalist' },
  { id: 'B01-002', expected: 'chowdhury_designer_1782759865_3930396611691818293_58963682247.jpg', type: 'image', group: 'P01', priority: 'C', note: 'Wider rectangular ceiling, recessed lights; exposed wires' },
  { id: 'B01-003', expected: 'chowdhury_designer_1791878247_4006886223485906347_58963682247.webp', type: 'image', group: 'P02', priority: 'B', note: 'Rounded layered ceiling, fan, teal accent' },
  { id: 'B01-004', expected: 'chowdhury_designer_1791878247_4006886249029311969_58963682247.webp', type: 'image', group: 'P02', priority: 'B', note: 'Rounded ceiling and fan close-up' },
  { id: 'B01-005', expected: 'chowdhury_designer_1791878247_4006886265370320163_58963682247.webp', type: 'image', group: 'P02', priority: 'B', note: 'Wider rounded ceiling with teal wall' },
  { id: 'B01-006', expected: 'chowdhury_designer_1769535484_3819462089187154183_58963682247.webp', type: 'image', group: 'P03', priority: 'B', note: 'Circular and diamond-pattern ceiling, chandelier' },
  { id: 'B01-007', expected: 'chowdhury_designer_1770826404_3830287311171653428_58963682247.webp', type: 'image', group: 'P04', priority: 'B', note: 'Installer working on radial gypsum ceiling' },
  { id: 'B01-008', expected: 'chowdhury_designer_1770826404_3830287312161515951_58963682247.webp', type: 'image', group: 'P04', priority: 'B', note: 'Unfinished radial flower-shaped gypsum' },
  { id: 'B01-009', expected: 'chowdhury_designer_1770912484_3831012713062104962_58963682247.webp', type: 'image', group: 'P05', priority: 'B', note: 'Rectangular ceiling with linear LED profile' },
  { id: 'B01-010', expected: 'chowdhury_designer_1770912484_3831012713993258442_58963682247.webp', type: 'image', group: 'P05', priority: 'B', note: 'Floating grooved rectangular ceiling and fan' },
  { id: 'B01-011', expected: 'chowdhury_designer_1771609047_3836856502037137388_58963682247.webp', type: 'image', group: 'P06', priority: 'B', note: 'Dark geometric warm-backlit ceiling' },
  { id: 'B01-012', expected: 'chowdhury_designer_1771609047_3836856502875991460_58963682247.webp', type: 'image', group: 'P06', priority: 'C', note: 'Unfinished angular gypsum ceiling' },
  { id: 'B01-013', expected: 'chowdhury_designer_1772040449_3840475693281593899_58963682247.webp', type: 'image', group: 'P07', priority: 'C', note: 'Unfinished layered grooved ceiling' },
  { id: 'B01-014', expected: 'chowdhury_designer_1772818568_3847002477787531858_58963682247.webp', type: 'image', group: 'P08', priority: 'C', note: 'Circular cyan-lit ceiling, fan (archive)' },
  { id: 'B01-015', expected: 'chowdhury_designer_1772818568_3847002478215351257_58963682247.webp', type: 'image', group: 'P08', priority: 'C', note: 'Curved cyan-lit ceiling, AC (archive)' },
  { id: 'B01-016', expected: 'chowdhury_designer_1776879216_3881064633373725129_58963682247.webp', type: 'image', group: 'P09', priority: 'B', note: 'Person beside illuminated wooden feature wall' },
  { id: 'B01-017', expected: 'chowdhury_designer_1776879216_3881064640789279409_58963682247.webp', type: 'image', group: 'P09', priority: 'A', note: 'Wood slats, black-and-gold marble-effect panel' },
  { id: 'B01-018', expected: 'chowdhury_designer_1782624962_3929260845607541830_58963682247.webp', type: 'image', group: 'P10', priority: 'B', note: 'Double-layer warm-lit rounded ceiling' },
  { id: 'B01-019', expected: 'chowdhury_designer_1782624962_3929260846832255070_58963682247.webp', type: 'image', group: 'P10', priority: 'B', note: 'Rounded ceiling corner and recessed lighting' },
  { id: 'B01-020', expected: 'chowdhury_designer_1782624962_3929260847897727098_58963682247.webp', type: 'image', group: 'P10', priority: 'B', note: 'Symmetrical layered ceiling, four downlights' },

  // Batch 02 (10 photos + 1 logo)
  { id: 'B02-001', expected: 'chowdhury_designer_1791878247_4006886231874471615_58963682247.webp', type: 'image', group: 'P02', priority: 'A', note: 'Wider rounded ceiling, fan, teal wall' },
  { id: 'B02-002', expected: 'chowdhury_designer_1791878247_4006886243626995235_58963682247.webp', type: 'image', group: 'P02', priority: 'B', note: 'Illuminated central ceiling and fan' },
  { id: 'B02-003', expected: 'chowdhury_designer_1791878247_4006886258063946581_58963682247.webp', type: 'image', group: 'P02', priority: 'B', note: 'Rounded ceiling corner, warm cove light' },
  { id: 'B02-004', expected: 'logo.webp', type: 'brand', group: 'BRAND-01', priority: 'A', note: 'Chowdhury Designer logo, suspended ceiling framework illustration' },
  { id: 'B02-005', expected: 'chowdhury_designer_1769535484_3819462092366424227_58963682247.webp', type: 'image', group: 'P03', priority: 'B', note: 'Circular and diamond ceiling under construction' },
  { id: 'B02-006', expected: 'chowdhury_designer_1770826404_3830287311372958116_58963682247.webp', type: 'image', group: 'P04', priority: 'B', note: 'Radial flower gypsum ceiling, open lighting channels' },
  { id: 'B02-007', expected: 'chowdhury_designer_1771609047_3836856502179738147_58963682247.webp', type: 'image', group: 'P06', priority: 'C', note: 'Unfinished angular ceiling' },
  { id: 'B02-008', expected: 'chowdhury_designer_1772040449_3840475694590210733_58963682247.webp', type: 'image', group: 'P07', priority: 'C', note: 'Unfinished grooved rectangular ceiling (near dup B01-013)' },
  { id: 'B02-009', expected: 'chowdhury_designer_1776879216_3881064638171975524_58963682247.webp', type: 'image', group: 'P09', priority: 'A', note: 'Angled illuminated marble-effect wall and plants' },
  { id: 'B02-010', expected: 'chowdhury_designer_1776879216_3881064649756680888_58963682247.webp', type: 'image', group: 'P09', priority: 'B', note: 'Wood slats, plants, integrated LED' },
  { id: 'B02-011', expected: 'chowdhury_designer_1782624962_3929260814410228140_58963682247.webp', type: 'image', group: 'P10', priority: 'A', note: 'Double-layer rounded warm-lit ceiling close-up' },

  // Batch 03 (20 videos)
  { id: 'B03-001', expected: 'chowdhury_designer_1780223906_3909123388601833174_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', note: 'Interior montage, warm lighting, greenery' },
  { id: 'B03-002', expected: 'chowdhury_designer_1781887584_3923077382030359033_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', note: 'Multiple ceilings, warm lighting, wood accents' },
  { id: 'B03-003', expected: 'chowdhury_designer_1782624962_3929260780231517036_58963682247.mp4', type: 'video', group: 'P10', priority: 'A', note: 'Double-layer rounded warm-lit ceiling' },
  { id: 'B03-004', expected: 'chowdhury_designer_1782624962_3929260817619535539_58963682247.mp4', type: 'video', group: 'P10', priority: 'A', note: 'Curved ceiling edges and integrated light' },
  { id: 'B03-005', expected: 'chowdhury_designer_1782759865_3930396782614419043_58963682247.mp4', type: 'video', group: 'P01', priority: 'A', note: 'Rectangular minimalist false ceiling' },
  { id: 'B03-006', expected: 'chowdhury_designer_1783783281_3938981163757039057_58963682247.mp4', type: 'video', group: 'P11', priority: 'B', note: 'Rounded rectangle, warm perimeter lighting' },
  { id: 'B03-007', expected: 'chowdhury_designer_1785951315_3957168470336569587_58963682247.mp4', type: 'video', group: 'P12', priority: 'A', note: 'Person demonstrating realistic sky ceiling' },
  { id: 'B03-008', expected: 'chowdhury_designer_1786257304_3959735005110511435_58963682247.mp4', type: 'video', group: 'P12', priority: 'C', note: 'Ceiling installation, sky effect' },
  { id: 'B03-009', expected: 'chowdhury_designer_1788238372_3976353623428478935_58963682247.mp4', type: 'video', group: 'P13', priority: 'B', note: 'Rounded amber-lit ceiling' },
  { id: 'B03-010', expected: 'chowdhury_designer_1791302942_4002061287995124732_58963682247.mp4', type: 'video', group: 'P14', priority: 'A', note: 'Curved linear profile lighting' },
  { id: 'B03-011', expected: 'chowdhury_designer_1791390122_4002790779013200087_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', note: 'Illuminated ceiling montage, installation' },
  { id: 'B03-012', expected: 'chowdhury_designer_1791474240_4003497660887214087_58963682247.mp4', type: 'video', group: 'P13', priority: 'C', note: 'Person showcasing ceiling' },
  { id: 'B03-013', expected: 'chowdhury_designer_1791878247_4006886237482958234_58963682247.mp4', type: 'video', group: 'P02', priority: 'A', note: 'Rounded ceiling with fan and teal wall' },
  { id: 'B03-014', expected: 'chowdhury_designer_1792951849_4015892575398958647_58963682247.mp4', type: 'video', group: 'P15', priority: 'A', note: 'Framework, panel installation & finishing' },
  { id: 'B03-015', expected: 'chowdhury_designer_1774329324_3859676247354394885_58963682247.mp4', type: 'video', group: 'P09', priority: 'B', note: 'Decorative wall panelling, slats, illuminated wall' },
  { id: 'B03-016', expected: 'chowdhury_designer_1775717456_3871320772476818260_58963682247.mp4', type: 'video', group: 'P16', priority: 'B', note: 'Modern ceiling with dark wood accents' },
  { id: 'B03-017', expected: 'chowdhury_designer_1776269119_3875948581669237591_58963682247.mp4', type: 'video', group: 'P17', priority: 'B', note: 'Workers handling slatted panels' },
  { id: 'B03-018', expected: 'chowdhury_designer_1776879216_3881064608635710606_58963682247.mp4', type: 'video', group: 'P09', priority: 'A', note: 'Illuminated feature wall with wood slats' },
  { id: 'B03-019', expected: 'chowdhury_designer_1777584404_3886982007909711240_58963682247.mp4', type: 'video', group: 'P18', priority: 'B', note: 'Blue circular ceiling and chandelier' },
  { id: 'B03-020', expected: 'chowdhury_designer_1779983666_3907107626324435203_58963682247.mp4', type: 'video', group: 'P18', priority: 'A', note: 'Construction -> blue-lit circular ceiling' },
];

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'public' || entry.name === 'scripts' || entry.name === 'src') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (/\.(jpg|jpeg|png|webp|mp4|mov|webm)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function probe(filePath) {
  try {
    const out = execFileSync('ffprobe', [
      '-v', 'error',
      '-show_entries', 'stream=width,height,codec_type,codec_name',
      '-show_entries', 'format=duration,size',
      '-of', 'json',
      filePath,
    ], { encoding: 'utf8' });
    const data = JSON.parse(out);
    const vStream = (data.streams || []).find((s) => s.codec_type === 'video');
    const aStream = (data.streams || []).find((s) => s.codec_type === 'audio');
    return {
      width: vStream?.width ?? null,
      height: vStream?.height ?? null,
      codec: vStream?.codec_name ?? null,
      hasAudio: Boolean(aStream),
      duration: data.format?.duration ? Number(Number(data.format.duration).toFixed(2)) : null,
      sizeBytes: data.format?.size ? Number(data.format.size) : fs.statSync(filePath).size,
    };
  } catch (err) {
    return { error: err.message };
  }
}

const localFiles = walkFiles(ROOT);
const byBasename = new Map();
const byStem = new Map();

for (const f of localFiles) {
  const base = path.basename(f);
  const stem = path.basename(f, path.extname(f));
  byBasename.set(base, f);
  byStem.set(stem, f);
}

const matchedFiles = new Set();
const report = [];

for (const item of MANIFEST_SPEC) {
  let found = byBasename.get(item.expected);
  let matchType = 'exact';
  if (!found) {
    const expectedStem = path.basename(item.expected, path.extname(item.expected));
    found = byStem.get(expectedStem);
    matchType = found ? 'stem_ext_diff' : 'missing';
  }
  if (found) matchedFiles.add(found);
  const meta = found ? probe(found) : null;
  report.push({
    ...item,
    matchType,
    actualPath: found ? path.relative(ROOT, found).replace(/\\/g, '/') : null,
    actualFilename: found ? path.basename(found) : null,
    ...meta,
  });
}

const extraFiles = localFiles
  .filter((f) => !matchedFiles.has(f))
  .map((f) => ({
    actualPath: path.relative(ROOT, f).replace(/\\/g, '/'),
    actualFilename: path.basename(f),
    ...probe(f),
  }));

const summary = {
  totalExpected: MANIFEST_SPEC.length,
  exactMatches: report.filter((r) => r.matchType === 'exact').length,
  stemExtDiffMatches: report.filter((r) => r.matchType === 'stem_ext_diff').length,
  missingCount: report.filter((r) => r.matchType === 'missing').length,
  extraFilesCount: extraFiles.length,
  report,
  extraFiles,
};

fs.mkdirSync(path.join(ROOT, 'scripts'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'scripts/inventory-report.json'), JSON.stringify(summary, null, 2));

console.log(`Expected: ${summary.totalExpected}`);
console.log(`Exact matches: ${summary.exactMatches}`);
console.log(`Stem matches (ext diff): ${summary.stemExtDiffMatches}`);
console.log(`Missing: ${summary.missingCount}`);
console.log(`Extra unmapped files: ${summary.extraFilesCount}`);
for (const ex of extraFiles) {
  console.log(`  EXTRA: ${ex.actualPath} (${ex.width}x${ex.height}, ${ex.sizeBytes} bytes)`);
}
