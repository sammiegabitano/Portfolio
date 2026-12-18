import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  Menu,
  X,
  Play,
  MapPin,
  Layout,
  Database,
  ClipboardList,
  Cpu,
} from 'lucide-react';
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILLS,
  WHAT_IM_DOING,
} from './data/portfolioData';
import {
  LpmasVisual,
  SafeImage,
  ShafVisual,
  TodoVisual,
} from './components/ProjectVisuals';
import { ProjectModal } from './components/ProjectModal';
import { TodoDemoModal } from './components/TodoDemoModal';
import { ContactModal } from './components/ContactModal';

type SkillFilter = 'All' | 'Front End' | 'Backend' | 'Other Skills';
type ProjectFilter = 'All' | 'IoT & Systems' | 'GeoMapping' | 'Web App';

export default function App() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isTodoDemoOpen, setIsTodoDemoOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHayagLightboxOpen, setIsHayagLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isHayagLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsHayagLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isHayagLightboxOpen]);

  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === projectFilter);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors hover:text-slate-900 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-slate-900 after:transition-transform after:duration-150 hover:after:scale-x-100 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap shrink-0 sm:text-sm"
            >
              Contact Me
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={
                isMobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-6 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-md px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Clean White Hero Section */}
        <section className="border-b border-slate-200 bg-white text-slate-900">
          <div className="mx-auto max-w-6xl px-6 pt-12 lg:pt-16">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Transparent Cutout Portrait on pure white */}
              <div className="order-2 flex items-end justify-center lg:order-1 lg:col-span-5">
                <SafeImage
                  src={PROFILE.portraitPath}
                  alt="Portrait of Samantha L. Gabitano wearing a navy blazer"
                  className="h-full max-h-[360px] w-auto object-contain object-bottom sm:max-h-[410px]"
                  fallbackTitle={PROFILE.name}
                  fallbackSubtitle={PROFILE.role}
                />
              </div>

              {/* Right Column: Hero Typography & Credentials */}
              <div className="order-1 flex flex-col justify-center pb-4 lg:order-2 lg:col-span-7 lg:pb-16">
                <h1 className="text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900">
                  Hi, I&apos;m Samantha L. Gabitano
                </h1>

                <p className="mt-4 text-lg font-semibold text-slate-700 sm:text-xl">
                  {PROFILE.role}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  <li>4th Year · Bachelor of Science in Information Technology</li>
                  <li>Northern Bukidnon State College</li>
                  <li>{PROFILE.location}</li>
                  <li>Front End · Backend · IoT &amp; GeoMapping Projects</li>
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap shrink-0"
                  >
                    View Projects
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap shrink-0"
                  >
                    Get in Touch
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section — portrait has zero background card/box */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              About Me
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-slate-900" />
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-7">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <p className="pt-2 text-base font-medium italic text-slate-800 sm:text-lg">
                &ldquo;{PROFILE.motto}&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 text-slate-700"
                    aria-hidden="true"
                  />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <GraduationCap
                    className="h-4 w-4 text-slate-700"
                    aria-hidden="true"
                  />
                  Northern Bukidnon State College
                </span>
              </div>
            </div>

            {/* Right Column: Clean transparent cutout portrait with no card background */}
            <div className="flex justify-center lg:col-span-5">
              <SafeImage
                src={PROFILE.portraitPath}
                alt="Samantha L. Gabitano portrait"
                className="max-h-88 w-auto object-contain"
                fallbackTitle={PROFILE.name}
                fallbackSubtitle={PROFILE.location}
              />
            </div>
          </div>

          {/* What I'm Doing 2x2 grid inspired by vcard-personal-portfolio */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              What I&apos;m Doing
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {WHAT_IM_DOING.map((item) => {
                const IconComponent =
                  item.id === 'frontend'
                    ? Layout
                    : item.id === 'backend'
                    ? Database
                    : item.id === 'pm'
                    ? ClipboardList
                    : Cpu;

                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="border-t border-slate-200 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Skills
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-slate-900" />
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div className="mt-8 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
              >
                {(
                  ['All', 'Front End', 'Backend', 'Other Skills'] as SkillFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={skillFilter === tab}
                    onClick={() => setSkillFilter(tab)}
                    className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      skillFilter === tab
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'All' ? 'All Skills' : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill, idx) => (
                <article
                  key={skill.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                      <span>{skill.category}</span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {skill.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="border-t border-slate-200 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Projects
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-slate-900" />
            </div>

            {/* Project Filter Tabs */}
            <div className="mt-8 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
              >
                {(
                  ['All', 'IoT & Systems', 'GeoMapping', 'Web App'] as ProjectFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab}
                    onClick={() => setProjectFilter(tab)}
                    className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      projectFilter === tab
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'All' ? 'All Projects' : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => {
                const isLeadCard =
                  project.id === 'lpmas' && projectFilter === 'All';

                return (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${project.title}`}
                    className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      isLeadCard ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    <div
                      className={`overflow-hidden border-b border-slate-200 ${
                        isLeadCard
                          ? 'h-64 lg:col-span-6 lg:h-full lg:border-r lg:border-b-0'
                          : 'h-60'
                      }`}
                    >
                      {project.id === 'lpmas' && <LpmasVisual />}
                      {project.id === 'sha-fd' && project.imagePath && (
                        <ShafVisual
                          src={project.imagePath}
                          alt={project.imageAlt ?? project.title}
                        />
                      )}
                      {project.id === 'todo-list' && <TodoVisual />}
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                        isLeadCard ? 'lg:col-span-6' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span>{project.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.role}</span>
                        </div>

                        <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm font-medium leading-snug text-slate-800">
                          {project.fullTitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                        <span className="text-xs text-slate-500">
                          {project.stack.slice(0, 3).join(' · ')}
                        </span>

                        <div className="flex items-center gap-3">
                          {project.hasInteractiveDemo && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsTodoDemoOpen(true);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                            >
                              <Play className="h-3 w-3" aria-hidden="true" />
                              Live Demo
                            </button>
                          )}
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 whitespace-nowrap shrink-0">
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Educational Background Section */}
        <section
          id="education"
          className="border-t border-slate-200 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Educational Background
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-slate-900" />
            </div>

            <div className="mx-auto mt-12 max-w-3xl space-y-5">
              {EDUCATION.map((edu) => (
                <article
                  key={`${edu.period}-${edu.program}`}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                        {edu.program}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {edu.institution},{' '}
                        <span className="font-mono tabular-nums">
                          {edu.period}
                        </span>
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-slate-700">
                        {edu.level} · {edu.status}
                      </p>
                    </div>
                  </div>

                  {edu.emblemPath && (
                    <button
                      type="button"
                      onClick={() => setIsHayagLightboxOpen(true)}
                      aria-label="View Northern Bukidnon State College HAYAG emblem"
                      className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-slate-200 bg-white p-1.5 pr-3 transition-colors hover:border-slate-400 sm:self-center"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-lg bg-slate-950">
                        <SafeImage
                          src={edu.emblemPath}
                          alt={edu.emblemAlt ?? edu.institution}
                          className="h-full w-full object-cover"
                          fallbackTitle="NBSC"
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                        HAYAG Emblem
                      </span>
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clean White Contact CTA Band */}
        <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-200 bg-white px-8 py-10 text-slate-900 md:flex-row md:items-center md:px-12">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-slate-500">
                  Student &amp; Project Manager · {PROFILE.location}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Have a question or want to connect?
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Feel free to reach out for school collaborations, internships,
                  or web project inquiries.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onLaunchTodoDemo={() => setIsTodoDemoOpen(true)}
      />

      <TodoDemoModal
        isOpen={isTodoDemoOpen}
        onClose={() => setIsTodoDemoOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* HAYAG NBSC Emblem Lightbox */}
      {isHayagLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hayag-lightbox-title"
          onClick={() => setIsHayagLightboxOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs text-slate-500">
                  2023 – Present · BS in Information Technology
                </p>
                <h3
                  id="hayag-lightbox-title"
                  className="text-base font-bold text-slate-900"
                >
                  Northern Bukidnon State College — HAYAG
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsHayagLightboxOpen(false)}
                aria-label="Close emblem preview"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-slate-950 p-6">
              <SafeImage
                src={PROFILE.hayagEmblemPath}
                alt="HAYAG Northern Bukidnon State College emblem"
                className="mx-auto max-h-96 w-auto rounded-lg object-contain"
                fallbackTitle="Northern Bukidnon State College"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
