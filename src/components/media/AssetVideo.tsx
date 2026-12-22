'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { getAsset } from '@/lib/media';

interface AssetVideoProps {
  id: string;
  className?: string;
  autoPlayLoop?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
  label?: string;
  showControls?: boolean;
}

export function AssetVideo({
  id,
  className = 'h-full w-full object-cover',
  autoPlayLoop = false,
  preload = 'none',
  label,
  showControls = true,
}: AssetVideoProps) {
  const asset = getAsset(id);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!autoPlayLoop || prefersReducedMotion || !videoRef.current) return;
    const vid = videoRef.current;
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [autoPlayLoop, prefersReducedMotion]);

  if (!asset || !asset.publicPath) {
    return null;
  }

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-charcoal">
      <video
        ref={videoRef}
        src={asset.publicPath}
        poster={asset.posterPath || undefined}
        muted
        loop
        playsInline
        preload={autoPlayLoop && !prefersReducedMotion ? 'metadata' : preload}
        aria-label={label || asset.alt}
        className={className}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {showControls && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause video: ${asset.alt}` : `Play video: ${asset.alt}`}
          className="absolute bottom-3 right-3 z-10 inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full border border-ivory/25 bg-charcoal/75 px-3 py-1.5 text-xs font-medium text-ivory backdrop-blur-sm transition hover:bg-charcoal"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
