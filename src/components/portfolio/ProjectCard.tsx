import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import type { ProjectCollection } from '@/types';
import { getAsset } from '@/lib/media';
import { AssetImage } from '@/components/media/AssetImage';

interface ProjectCardProps {
  project: ProjectCollection;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cover = getAsset(project.coverAssetId);
  const isVideoCover = cover?.type === 'video';
  const hasInProgress = project.media.some((m) => m.stage === 'in-progress');

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block transition active:scale-[0.99]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-hairline bg-charcoal">
        {isVideoCover && cover.posterPath ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.posterPath}
              alt={cover.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Video</span>
            </span>
          </>
        ) : (
          <AssetImage
            id={project.coverAssetId}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        {hasInProgress && (
          <span className="absolute left-3 top-3 rounded-sm bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium text-champagne backdrop-blur-sm">
            Execution sequence
          </span>
        )}
      </div>

      <div className="mt-4 border-t border-hairline pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-walnut">{project.category}</span>
          <ArrowUpRight
            className="h-4 w-4 text-charcoal/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-walnut"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-1.5 font-serif text-xl font-semibold text-charcoal md:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal/75">
          {project.summary}
        </p>
      </div>
    </Link>
  );
}
