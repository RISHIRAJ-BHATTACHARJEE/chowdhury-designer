import manifestData from '@/data/asset-manifest.json';
import type { AssetManifestItem } from '@/types';

const MANIFEST = manifestData as AssetManifestItem[];

const BY_ID = new Map<string, AssetManifestItem>(
  MANIFEST.map((item) => [item.id, item])
);

export function getAsset(id: string): AssetManifestItem | undefined {
  const item = BY_ID.get(id);
  if (!item || item.status !== 'public') {
    return undefined;
  }
  return item;
}

export function getPublicAssets(): AssetManifestItem[] {
  return MANIFEST.filter((item) => item.status === 'public');
}

export function getLogoAsset(): AssetManifestItem | undefined {
  return getAsset('B02-004');
}
