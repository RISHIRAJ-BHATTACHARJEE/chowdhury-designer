'use client';

import { useState } from 'react';
import type { ProjectCategory, ProjectCollection } from '@/types';
import { PROJECT_CATEGORIES } from '@/data/projects';
import { ProjectCard } from './ProjectCard';

interface ProjectsGridProps {
  projects: ProjectCollection[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selected, setSelected] = useState<'All' | ProjectCategory>('All');

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.category === selected);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2 border-b border-hairline pb-6"
        role="tablist"
        aria-label="Filter collections by category"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide uppercase transition ${
                active
                  ? 'bg-charcoal text-ivory'
                  : 'border border-hairline bg-white text-charcoal hover:bg-ivory-warm'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
