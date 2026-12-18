import { useEffect } from 'react';
import { X, ArrowUpRight, MapPin, Briefcase } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { LpmasVisual, SafeImage, TodoVisual } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onLaunchTodoDemo: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onLaunchTodoDemo,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{project.code}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Media Frame */}
        <div className="border-b border-slate-200 bg-slate-50">
          {project.id === 'lpmas' && (
            <div className="h-64 sm:h-72">
              <LpmasVisual />
            </div>
          )}
          {project.id === 'sha-fd' && project.imagePath && (
            <div className="flex items-center justify-center bg-[#f2f1ed] p-4 sm:p-6">
              <SafeImage
                src={project.imagePath}
                alt={project.imageAlt ?? project.title}
                className="max-h-80 w-auto rounded-xl object-contain"
                fallbackTitle={project.title}
                fallbackSubtitle={project.location}
              />
            </div>
          )}
          {project.id === 'todo-list' && (
            <div className="h-64">
              <TodoVisual />
            </div>
          )}
        </div>

        {/* Case Study Details */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h4 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
              {project.fullTitle}
            </h4>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {project.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {project.location}
              </span>
            </div>
          </div>

          <div className="grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <h5 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Problem Context
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {project.problem}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Implementation Approach
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h5 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Key Contributions
            </h5>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <div className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Technologies: </span>
              {project.stack.join(' · ')}
            </div>

            {project.hasInteractiveDemo && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchTodoDemo();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Launch Interactive Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
