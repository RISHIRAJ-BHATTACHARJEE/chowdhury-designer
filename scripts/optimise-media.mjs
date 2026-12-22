import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const ORIGINALS_DIR = path.join(ROOT, 'assets', 'originals');
const PUBLIC_MEDIA = path.join(ROOT, 'public', 'media');

// Load inventory spec by re-scanning assets/originals
const MANIFEST_SPEC = [
  { id: 'B01-001', expected: 'chowdhury_designer_1782759865_3930396392363301537_58963682247.jpg', type: 'image', group: 'P01', priority: 'B', public: true, alt: 'Rectangular warm-lit gypsum false ceiling with recessed downlights' },
  { id: 'B01-002', expected: 'chowdhury_designer_1782759865_3930396611691818293_58963682247.jpg', type: 'image', group: 'P01', priority: 'C', public: false, alt: 'Wider rectangular false ceiling during wiring and recessed light installation' },
  { id: 'B01-003', expected: 'chowdhury_designer_1791878247_4006886223485906347_58963682247.webp', type: 'image', group: 'P02', priority: 'B', public: true, alt: 'Rounded layered gypsum ceiling with warm cove lighting and ceiling fan' },
  { id: 'B01-004', expected: 'chowdhury_designer_1791878247_4006886249029311969_58963682247.webp', type: 'image', group: 'P02', priority: 'B', public: true, alt: 'Close-up of rounded gypsum ceiling layers and recessed cove light' },
  { id: 'B01-005', expected: 'chowdhury_designer_1791878247_4006886265370320163_58963682247.webp', type: 'image', group: 'P02', priority: 'B', public: true, alt: 'Wider view of rounded warm-lit ceiling above teal accent wall' },
  { id: 'B01-006', expected: 'chowdhury_designer_1769535484_3819462089187154183_58963682247.webp', type: 'image', group: 'P03', priority: 'B', public: true, alt: 'Circular and diamond-pattern decorative gypsum ceiling with chandelier' },
  { id: 'B01-007', expected: 'chowdhury_designer_1770826404_3830287311171653428_58963682247.webp', type: 'image', group: 'P04', priority: 'B', public: true, alt: 'Craftsman installing a radial gypsum false ceiling on site' },
  { id: 'B01-008', expected: 'chowdhury_designer_1770826404_3830287312161515951_58963682247.webp', type: 'image', group: 'P04', priority: 'B', public: true, alt: 'Unfinished radial flower-shaped gypsum ceiling framework during installation' },
  { id: 'B01-009', expected: 'chowdhury_designer_1770912484_3831012713062104962_58963682247.webp', type: 'image', group: 'P05', priority: 'B', public: true, alt: 'Rectangular gypsum ceiling featuring linear LED profile lighting' },
  { id: 'B01-010', expected: 'chowdhury_designer_1770912484_3831012713993258442_58963682247.webp', type: 'image', group: 'P05', priority: 'B', public: true, alt: 'Floating grooved rectangular ceiling with integrated linear lights and fan' },
  { id: 'B01-011', expected: 'chowdhury_designer_1771609047_3836856502037137388_58963682247.webp', type: 'image', group: 'P06', priority: 'B', public: true, alt: 'Angular geometric ceiling with warm backlit perimeter recesses' },
  { id: 'B01-012', expected: 'chowdhury_designer_1771609047_3836856502875991460_58963682247.webp', type: 'image', group: 'P06', priority: 'C', public: false, alt: 'Unfinished angular gypsum ceiling frame in low light' },
  { id: 'B01-013', expected: 'chowdhury_designer_1772040449_3840475693281593899_58963682247.webp', type: 'image', group: 'P07', priority: 'C', public: false, alt: 'Unfinished layered grooved gypsum ceiling' },
  { id: 'B01-014', expected: 'chowdhury_designer_1772818568_3847002477787531858_58963682247.webp', type: 'image', group: 'P08', priority: 'C', public: false, alt: 'Circular cyan-lit false ceiling with ceiling fan' },
  { id: 'B01-015', expected: 'chowdhury_designer_1772818568_3847002478215351257_58963682247.webp', type: 'image', group: 'P08', priority: 'C', public: false, alt: 'Curved cyan-lit ceiling detail' },
  { id: 'B01-016', expected: 'chowdhury_designer_1776879216_3881064633373725129_58963682247.webp', type: 'image', group: 'P09', priority: 'B', public: false, alt: 'Person standing beside illuminated wooden slat feature wall' },
  { id: 'B01-017', expected: 'chowdhury_designer_1776879216_3881064640789279409_58963682247.webp', type: 'image', group: 'P09', priority: 'A', public: true, alt: 'Vertical wood slats over black-and-gold marble-effect feature panel' },
  { id: 'B01-018', expected: 'chowdhury_designer_1782624962_3929260845607541830_58963682247.webp', type: 'image', group: 'P10', priority: 'B', public: true, alt: 'Double-layer warm-lit rounded gypsum ceiling detail' },
  { id: 'B01-019', expected: 'chowdhury_designer_1782624962_3929260846832255070_58963682247.webp', type: 'image', group: 'P10', priority: 'B', public: true, alt: 'Rounded gypsum ceiling corner with recessed cove and downlights' },
  { id: 'B01-020', expected: 'chowdhury_designer_1782624962_3929260847897727098_58963682247.webp', type: 'image', group: 'P10', priority: 'B', public: true, alt: 'Symmetrical layered gypsum ceiling with four recessed downlights' },

  { id: 'B02-001', expected: 'chowdhury_designer_1791878247_4006886231874471615_58963682247.webp', type: 'image', group: 'P02', priority: 'A', public: true, alt: 'Double-tier rounded gypsum ceiling with warm cove lighting and teal accent wall' },
  { id: 'B02-002', expected: 'chowdhury_designer_1791878247_4006886243626995235_58963682247.webp', type: 'image', group: 'P02', priority: 'B', public: true, alt: 'Illuminated central rounded ceiling tray with warm perimeter glow' },
  { id: 'B02-003', expected: 'chowdhury_designer_1791878247_4006886258063946581_58963682247.webp', type: 'image', group: 'P02', priority: 'B', public: true, alt: 'Architectural close-up of curved gypsum cove lighting corner' },
  { id: 'B02-004', expected: 'logo.webp', type: 'brand', group: 'BRAND-01', priority: 'A', public: true, alt: 'Chowdhury Designer brand mark showing suspended ceiling grid' },
  { id: 'B02-005', expected: 'chowdhury_designer_1769535484_3819462092366424227_58963682247.webp', type: 'image', group: 'P03', priority: 'B', public: true, alt: 'Circular and diamond gypsum ceiling framework under construction' },
  { id: 'B02-006', expected: 'chowdhury_designer_1770826404_3830287311372958116_58963682247.webp', type: 'image', group: 'P04', priority: 'B', public: true, alt: 'Radial flower gypsum ceiling with open lighting channels during execution' },
  { id: 'B02-007', expected: 'chowdhury_designer_1771609047_3836856502179738147_58963682247.webp', type: 'image', group: 'P06', priority: 'C', public: false, alt: 'Unfinished angular ceiling frame' },
  { id: 'B02-008', expected: 'chowdhury_designer_1772040449_3840475694590210733_58963682247.webp', type: 'image', group: 'P07', priority: 'C', public: false, alt: 'Unfinished grooved rectangular ceiling (near duplicate)' },
  { id: 'B02-009', expected: 'chowdhury_designer_1776879216_3881064638171975524_58963682247.webp', type: 'image', group: 'P09', priority: 'A', public: true, alt: 'Illuminated black-and-gold marble-effect feature wall framed by wood slats and indoor plants' },
  { id: 'B02-010', expected: 'chowdhury_designer_1776879216_3881064649756680888_58963682247.webp', type: 'image', group: 'P09', priority: 'B', public: true, alt: 'Vertical wood slat wall panelling with integrated warm LED strip and foliage' },
  { id: 'B02-011', expected: 'chowdhury_designer_1782624962_3929260814410228140_58963682247.webp', type: 'image', group: 'P10', priority: 'A', public: true, alt: 'Double-layer rounded gypsum ceiling with warm recessed cove lighting' },

  { id: 'B03-001', expected: 'chowdhury_designer_1780223906_3909123388601833174_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', public: false, alt: 'Interior montage with warm lighting and greenery' },
  { id: 'B03-002', expected: 'chowdhury_designer_1781887584_3923077382030359033_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', public: false, alt: 'Montage of warm-lit ceilings and wood accents' },
  { id: 'B03-003', expected: 'chowdhury_designer_1782624962_3929260780231517036_58963682247.mp4', type: 'video', group: 'P10', priority: 'A', public: true, alt: 'Walkthrough of double-layer rounded gypsum ceiling with warm cove lighting' },
  { id: 'B03-004', expected: 'chowdhury_designer_1782624962_3929260817619535539_58963682247.mp4', type: 'video', group: 'P10', priority: 'A', public: true, alt: 'Detail pan of curved gypsum ceiling edges and integrated lighting' },
  { id: 'B03-005', expected: 'chowdhury_designer_1782759865_3930396782614419043_58963682247.mp4', type: 'video', group: 'P01', priority: 'A', public: true, alt: 'Rectangular minimalist false ceiling with warm perimeter glow' },
  { id: 'B03-006', expected: 'chowdhury_designer_1783783281_3938981163757039057_58963682247.mp4', type: 'video', group: 'P11', priority: 'B', public: true, alt: 'Rounded rectangle ceiling with warm perimeter lighting' },
  { id: 'B03-007', expected: 'chowdhury_designer_1785951315_3957168470336569587_58963682247.mp4', type: 'video', group: 'P12', priority: 'A', public: false, alt: 'Sky-effect ceiling panel demonstration' },
  { id: 'B03-008', expected: 'chowdhury_designer_1786257304_3959735005110511435_58963682247.mp4', type: 'video', group: 'P12', priority: 'C', public: false, alt: 'Sky-effect ceiling installation clip' },
  { id: 'B03-009', expected: 'chowdhury_designer_1788238372_3976353623428478935_58963682247.mp4', type: 'video', group: 'P13', priority: 'B', public: true, alt: 'Rounded amber-lit ceiling walkthrough' },
  { id: 'B03-010', expected: 'chowdhury_designer_1791302942_4002061287995124732_58963682247.mp4', type: 'video', group: 'P14', priority: 'A', public: true, alt: 'Curved linear LED profile lighting ceiling showcase' },
  { id: 'B03-011', expected: 'chowdhury_designer_1791390122_4002790779013200087_58963682247.mp4', type: 'video', group: 'PROMO', priority: 'C', public: false, alt: 'Illuminated ceiling installation montage' },
  { id: 'B03-012', expected: 'chowdhury_designer_1791474240_4003497660887214087_58963682247.mp4', type: 'video', group: 'P13', priority: 'C', public: false, alt: 'Ceiling showcase video' },
  { id: 'B03-013', expected: 'chowdhury_designer_1791878247_4006886237482958234_58963682247.mp4', type: 'video', group: 'P02', priority: 'A', public: true, alt: 'Rounded layered ceiling with ceiling fan and teal wall' },
  { id: 'B03-014', expected: 'chowdhury_designer_1792951849_4015892575398958647_58963682247.mp4', type: 'video', group: 'P15', priority: 'A', public: true, alt: 'Ceiling metal framework, gypsum board installation and finishing sequence' },
  { id: 'B03-015', expected: 'chowdhury_designer_1774329324_3859676247354394885_58963682247.mp4', type: 'video', group: 'P09', priority: 'B', public: true, alt: 'Decorative wall panelling and wood slats installation' },
  { id: 'B03-016', expected: 'chowdhury_designer_1775717456_3871320772476818260_58963682247.mp4', type: 'video', group: 'P16', priority: 'B', public: true, alt: 'Modern false ceiling with dark wood-accented recesses' },
  { id: 'B03-017', expected: 'chowdhury_designer_1776269119_3875948581669237591_58963682247.mp4', type: 'video', group: 'P17', priority: 'B', public: true, alt: 'Installers handling and fitting slatted decorative wall panels' },
  { id: 'B03-018', expected: 'chowdhury_designer_1776879216_3881064608635710606_58963682247.mp4', type: 'video', group: 'P09', priority: 'A', public: true, alt: 'Close-up of illuminated marble-effect feature wall with vertical wood slats' },
  { id: 'B03-019', expected: 'chowdhury_designer_1777584404_3886982007909711240_58963682247.mp4', type: 'video', group: 'P18', priority: 'B', public: true, alt: 'Circular blue-lit decorative ceiling with central chandelier' },
  { id: 'B03-020', expected: 'chowdhury_designer_1779983666_3907107626324435203_58963682247.mp4', type: 'video', group: 'P18', priority: 'A', public: true, alt: 'Construction-to-finish sequence of circular blue-lit decorative ceiling' },
];

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

function probe(filePath) {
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
    hasAudio: Boolean(aStream),
    duration: data.format?.duration ? Number(Number(data.format.duration).toFixed(2)) : null,
  };
}

fs.mkdirSync(path.join(PUBLIC_MEDIA, 'brand'), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_MEDIA, 'images'), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_MEDIA, 'videos'), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_MEDIA, 'posters'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src', 'data'), { recursive: true });

const allOriginals = walkFiles(ORIGINALS_DIR);
const byBase = new Map(allOriginals.map((f) => [path.basename(f), f]));
const byStem = new Map(allOriginals.map((f) => [path.basename(f, path.extname(f)), f]));

const manifest = [];

for (const item of MANIFEST_SPEC) {
  const stem = path.basename(item.expected, path.extname(item.expected));
  const src = byBase.get(item.expected) ?? byStem.get(stem);
  if (!src) {
    manifest.push({ ...item, status: 'missing', originalPath: null });
    continue;
  }

  const lowerId = item.id.toLowerCase();
  const relOriginal = path.relative(ROOT, src).replace(/\\/g, '/');
  const meta = probe(src);

  if (!item.public) {
    manifest.push({
      id: item.id,
      type: item.type,
      group: item.group,
      priority: item.priority,
      status: 'archive',
      originalFilename: path.basename(src),
      originalPath: relOriginal,
      publicPath: null,
      posterPath: null,
      width: meta.width,
      height: meta.height,
      duration: meta.duration,
      alt: item.alt,
    });
    continue;
  }

  if (item.type === 'brand') {
    const outPath = path.join(PUBLIC_MEDIA, 'brand', 'logo.webp');
    if (!fs.existsSync(outPath)) {
      execFileSync('ffmpeg', ['-y', '-i', src, '-c:v', 'libwebp', '-quality', '90', outPath], { stdio: 'ignore' });
    }
    manifest.push({
      id: item.id,
      type: 'brand',
      group: item.group,
      priority: item.priority,
      status: 'public',
      originalFilename: path.basename(src),
      originalPath: relOriginal,
      publicPath: '/media/brand/logo.webp',
      posterPath: null,
      width: meta.width,
      height: meta.height,
      duration: null,
      alt: item.alt,
    });
  } else if (item.type === 'image') {
    const outPath = path.join(PUBLIC_MEDIA, 'images', `${lowerId}.webp`);
    const targetW = meta.width && meta.width > 1400 ? 1400 : meta.width;
    if (!fs.existsSync(outPath)) {
      const vf = targetW ? `scale=${targetW}:-2` : 'null';
      execFileSync('ffmpeg', ['-y', '-i', src, '-vf', vf, '-c:v', 'libwebp', '-quality', '82', outPath], { stdio: 'ignore' });
    }
    const outMeta = probe(outPath);
    manifest.push({
      id: item.id,
      type: 'image',
      group: item.group,
      priority: item.priority,
      status: 'public',
      originalFilename: path.basename(src),
      originalPath: relOriginal,
      publicPath: `/media/images/${lowerId}.webp`,
      posterPath: null,
      width: outMeta.width,
      height: outMeta.height,
      duration: null,
      alt: item.alt,
    });
  } else if (item.type === 'video') {
    const outVideo = path.join(PUBLIC_MEDIA, 'videos', `${lowerId}.mp4`);
    const outPoster = path.join(PUBLIC_MEDIA, 'posters', `${lowerId}.webp`);
    const targetW = meta.width && meta.width > 720 ? 720 : meta.width;
    if (!fs.existsSync(outVideo)) {
      const vf = `scale=${targetW}:-2`;
      execFileSync('ffmpeg', [
        '-y', '-i', src,
        '-vf', vf,
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '27',
        '-pix_fmt', 'yuv420p',
        '-an',
        '-movflags', '+faststart',
        outVideo,
      ], { stdio: 'ignore' });
    }
    if (!fs.existsSync(outPoster)) {
      const seekSec = meta.duration ? Math.min(Math.max(meta.duration * 0.35, 0.5), meta.duration - 0.3).toFixed(2) : '1.0';
      const vf = `scale=${targetW}:-2`;
      execFileSync('ffmpeg', [
        '-y', '-ss', seekSec, '-i', src,
        '-frames:v', '1',
        '-vf', vf,
        '-c:v', 'libwebp', '-quality', '82',
        outPoster,
      ], { stdio: 'ignore' });
    }
    const outMeta = probe(outVideo);
    manifest.push({
      id: item.id,
      type: 'video',
      group: item.group,
      priority: item.priority,
      status: 'public',
      originalFilename: path.basename(src),
      originalPath: relOriginal,
      publicPath: `/media/videos/${lowerId}.mp4`,
      posterPath: `/media/posters/${lowerId}.webp`,
      width: outMeta.width,
      height: outMeta.height,
      duration: outMeta.duration,
      alt: item.alt,
    });
  }
}

fs.writeFileSync(path.join(ROOT, 'src', 'data', 'asset-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Generated asset-manifest.json with ${manifest.length} entries (${manifest.filter((m) => m.status === 'public').length} public, ${manifest.filter((m) => m.status === 'archive').length} archive, ${manifest.filter((m) => m.status === 'missing').length} missing).`);
