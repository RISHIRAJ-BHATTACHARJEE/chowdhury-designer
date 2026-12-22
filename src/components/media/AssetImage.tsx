import Image from 'next/image';
import { getAsset } from '@/lib/media';

interface AssetImageProps {
  id: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  objectPosition?: string;
}

export function AssetImage({
  id,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  fill = false,
  objectPosition = 'center',
}: AssetImageProps) {
  const asset = getAsset(id);
  if (!asset || !asset.publicPath) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-charcoal/10 p-6 text-center text-xs text-stone"
        role="img"
        aria-label={alt || 'Architectural interior detail'}
      >
        Media unavailable
      </div>
    );
  }

  const resolvedAlt = alt || asset.alt;

  if (fill) {
    return (
      <Image
        src={asset.publicPath}
        alt={resolvedAlt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectPosition }}
      />
    );
  }

  return (
    <Image
      src={asset.publicPath}
      alt={resolvedAlt}
      width={asset.width || 1200}
      height={asset.height || 1600}
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectPosition }}
    />
  );
}
