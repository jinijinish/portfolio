'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  Variants,
  MotionConfig,
} from 'framer-motion';

/* ---------- Types ---------- */

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  stack: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  metric?: { value: string; label: string };
}

export interface ProjectSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  projects?: Project[];
}

/* ---------- Defaults ---------- */

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'readers-inspiration',
    index: '01',
    title: 'READERS INSPIRATION',
    subtitle: 'News & Media Platform',
    year: '2025',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Socket.io', 'Cloudflare R2'],
    description:
      'Architected a news and media platform with Next.js SSR/SSG, cutting page load time by 45% and improving search crawlability.',
    highlights: [
      '10,000+ monthly visitors',
      'Session duration up 35%',
      'Real-time via Socket.io (+40% interaction)',
      '5,000+ daily API requests',
    ],
    liveUrl: 'https://www.readersinspiration.com/',
    accent: '#D9B48F',
    metric: { value: '10K+', label: 'MONTHLY VISITORS' },
  },
  {
    id: 'jobseekers',
    index: '02',
    title: 'JOBSEEKERS PORTAL',
    subtitle: 'Kafka-based Job Portal',
    year: '2025',
    role: 'Full Stack Developer',
    stack: ['Next.js', 'Node.js', 'Docker', 'Apache Kafka', 'Cloudflare R2'],
    description:
      'Delivered three separate applications (job seekers, companies, administrators) on one shared, scalable Node.js API.',
    highlights: [
      '3 apps · 1 shared API',
      'Event-driven with Apache Kafka',
      'SEO-friendly server-rendered pages',
      'Fully Dockerized services',
    ],
    liveUrl: 'https://indianjobs.shop',
    accent: '#C77A6B',
    metric: { value: '3', label: 'APPS · 1 API' },
  },
  {
    id: 'lead-management',
    index: '03',
    title: 'LEAD MANAGEMENT SYSTEM',
    subtitle: 'Role-based Internal Tool',
    year: '2024',
    role: 'Full Stack Developer',
    stack: ['Python', 'Django', 'DRF', 'JWT', 'PostgreSQL'],
    description:
      'Designed and developed a full-stack web application with secure role-based access used daily by 50+ active staff.',
    highlights: [
      '50+ active daily users',
      'Admin / Staff / Viewer RBAC',
      '60% faster lead assignment, 35% faster APIs',
      '99.9% uptime · zero data-loss',
    ],
    accent: '#E0A87A',
    metric: { value: '50+', label: 'ACTIVE USERS' },
  },
  {
    id: 'timira-spa',
    index: '04',
    title: 'TIMIRA DAY SPA',
    subtitle: 'Marketing Website',
    year: '2024',
    role: 'Frontend Developer',
    stack: ['HTML5', 'CSS3', 'Responsive Design'],
    description:
      'Built a responsive website for a Bengaluru day spa with Home, Services, About and Contact pages.',
    highlights: [
      '25+ therapies catalogued',
      'Book Now CTAs',
      'Contact with address, phone, email',
      'Mobile-first responsive',
    ],
    liveUrl: 'https://www.timiradayspa.in/',
    accent: '#B8895E',
    metric: { value: '25+', label: 'SERVICES' },
  },
  {
    id: 'aruvi-foundation',
    index: '05',
    title: 'ARUVI FOUNDATION TRUST',
    subtitle: 'Non-Profit Website',
    year: '2025',
    role: 'Frontend Developer',
    stack: ['HTML5', 'CSS3', 'Responsive Design'],
    description:
      'Built and delivered a responsive website for a foundation trust, giving the organisation a fast, accessible online presence.',
    highlights: [
      'Delivered end-to-end',
      'Responsive, fast-loading pages',
      'Accessible layout & clean typography',
      'Live in production',
    ],
    liveUrl: 'https://aruvifoundationtrust.org/',
    accent: '#8FB9A8',
    metric: { value: 'LIVE', label: 'PRODUCTION SITE' },
  },
  {
    id: 'j3-website',
    index: '06',
    title: 'J3 WEBSITE',
    subtitle: 'Business Website',
    year: '2025',
    role: 'Frontend Developer',
    stack: ['HTML5', 'CSS3', 'Responsive Design'],
    description:
      'Designed and shipped a clean, responsive business website end to end, optimised for fast loads and mobile devices.',
    highlights: [
      'Delivered end-to-end',
      'Responsive, fast-loading pages',
      'Clean, modern UI',
      'Live in production',
    ],
    liveUrl: 'https://j3.viewwebsite.shop/',
    accent: '#A8B7D9',
    metric: { value: 'LIVE', label: 'PRODUCTION SITE' },
  },
];

/* ---------- Variants ---------- */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: LUXE_EASE },
  },
};

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- Flip Card ---------- */

const FlipCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: LUXE_EASE, delay: index * 0.06 }}
      className="snap-center shrink-0 basis-[85%] sm:basis-[46%] lg:basis-[31%] xl:basis-[30%] px-2"
      style={{ perspective: '1400px' }}
    >
      <div
        className="group relative w-full"
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onFocus={() => setFlipped(true)}
        onBlur={() => setFlipped(false)}
      >
        <motion.div
          className="relative w-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.75, ease: LUXE_EASE }}
        >
          {/* ---------- FRONT ---------- */}
          <div
            className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D9B48F]/20 bg-[#0A0102]/60 p-4 backdrop-blur-sm transition-colors duration-500 group-hover:border-[#D9B48F]/45 sm:aspect-[16/10] sm:p-5"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(ellipse at 0% 0%, ${project.accent}22, transparent 60%)`,
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span
                  className="font-serif text-2xl leading-none tabular-nums sm:text-3xl"
                  style={{ color: project.accent }}
                >
                  {project.index}
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-[#F0D5BC]/40">
                  {project.year}
                </span>
              </div>

              {project.metric && (
                <div className="text-right">
                  <div
                    className="font-serif leading-none"
                    style={{ color: project.accent, fontSize: '1.15rem' }}
                  >
                    {project.metric.value}
                  </div>
                  <div className="mt-0.5 text-[7.5px] font-medium uppercase tracking-[0.18em] text-[#F0D5BC]/45">
                    {project.metric.label}
                  </div>
                </div>
              )}
            </div>

            <div className="relative z-10 space-y-1.5">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-[#D9B48F]/70">
                {project.subtitle}
              </p>
              <h3
                className="font-serif font-normal uppercase leading-[1.05] tracking-[-0.01em] text-[#F4E1CC]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 1.45rem)' }}
              >
                {project.title}
              </h3>
              <p className="line-clamp-3 text-[11px] leading-[1.55] text-[#F0D5BC]/65">
                {project.description}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#F0D5BC]/40">
                {project.role}
              </p>
              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D9B48F]/60">
                HOVER TO FLIP ⟲
              </span>
            </div>
          </div>

          {/* ---------- BACK ---------- */}
          <div
            className="absolute inset-0 flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 backdrop-blur-sm sm:aspect-[16/10] sm:p-5"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderColor: `${project.accent}55`,
              background: `linear-gradient(160deg, ${project.accent}14, #0A0102ee 55%)`,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 100% 0%, ${project.accent}22, transparent 65%)`,
              }}
            />

            <div className="relative z-10 space-y-1">
              <p
                className="text-[8.5px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: project.accent }}
              >
                {project.subtitle}
              </p>
              <h3
                className="font-serif font-normal uppercase leading-[1.05] text-[#F4E1CC]"
                style={{ fontSize: 'clamp(0.95rem, 2vw, 1.3rem)' }}
              >
                {project.title}
              </h3>
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center gap-3 py-2">
              <ul className="space-y-1.5">
                {project.highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[9px]"
                      style={{ color: project.accent }}
                    >
                      ✦
                    </span>
                    <span className="text-[10px] leading-[1.4] text-[#F0D5BC]/80">
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-x-2 gap-y-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[7.5px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: `${project.accent}cc` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/btn inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#F4E1CC] transition-colors duration-300"
                  style={{
                    borderColor: `${project.accent}66`,
                    background: `${project.accent}12`,
                  }}
                >
                  VIEW LIVE
                  <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-0.5">
                    &rarr;
                  </span>
                </a>
              ) : (
                <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#F0D5BC]/35">
                  INTERNAL TOOL
                </span>
              )}

              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#F0D5BC]/40">
                ⟲ BACK
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ---------- Main ---------- */

export const ProjectSection: React.FC<ProjectSectionProps> = ({
  eyebrow = 'SELECTED WORK',
  title = 'PROJECTS',
  intro = 'Production platforms shipped end-to-end — from schema design and APIs to pixel-perfect, SEO-optimized frontends. Each one lives, scales, and serves real users.',
  projects = DEFAULT_PROJECTS,
}) => {
  const safeProjects = projects.length > 0 ? projects : DEFAULT_PROJECTS;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<number | null>(null);

  const total = safeProjects.length;

  /* Scroll the horizontal track to a given card index */
  const scrollToCard = useCallback(
    (idx: number, behavior: ScrollBehavior = 'smooth') => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.children[idx] as HTMLElement | undefined;
      if (!card) return;
      const offset = card.offsetLeft - track.offsetLeft;

      /* Pause auto-scroll while the smooth jump is animating, then resume */
      isPausedRef.current = true;
      track.scrollTo({ left: offset, behavior });

      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      resumeTimeoutRef.current = window.setTimeout(() => {
        isPausedRef.current = false;
      }, 700);
    },
    []
  );

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      setCurrentIndex(normalized);
      scrollToCard(normalized);
    },
    [total, scrollToCard]
  );

  /* Keep index in sync while the user scrolls the track manually */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      children.forEach((child, i) => {
        const childCenter =
          child.offsetLeft - track.offsetLeft + child.clientWidth / 2;
        const dist = Math.abs(childCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      const logical = closest % total;
      setCurrentIndex((prev) => (prev === logical ? prev : logical));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [total]);

  const progressPercent = ((currentIndex + 1) / total) * 100;

  /* Keyboard navigation — when the track is focused */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [currentIndex, goToSlide]);

  /* ---------- Auto-scroll carousel (continuous, jitter-free) ---------- */
  const isPausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total <= 1) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    /* Disable CSS smooth scrolling during the rAF loop — this is what
       prevents the per-frame jitter. We restore it just before any
       programmatic smooth scroll (see scrollToCard). */
    const originalBehavior = track.style.scrollBehavior;
    track.style.scrollBehavior = 'auto';

    let frameId: number;
    let lastTime = performance.now();
    const SPEED = 45; // pixels per second

    const step = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05); // clamp big tab-switch gaps
      lastTime = time;

      if (!isPausedRef.current) {
        const halfWidth = track.scrollWidth / 2;

        track.scrollLeft += SPEED * delta;

        if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      track.style.scrollBehavior = originalBehavior;
    };
  }, [total]);

  /* Pause / resume helpers */
  const pauseAuto = () => {
    isPausedRef.current = true;
  };
  const resumeAuto = () => {
    isPausedRef.current = false;
  };

  /* Touch: pause on start, resume after momentum has settled */
  const handleTouchStart = () => {
    pauseAuto();
  };
  const handleTouchEnd = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(() => {
      resumeAuto();
    }, 900);
  };

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-label="Selected projects"
        className="relative flex h-[100svh] max-h-[100svh] w-full select-none flex-col overflow-hidden overscroll-none bg-[#2A0708] text-[#F0D5BC]"
      >
        {/* Cinematic lighting layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(150,38,42,0.4),rgba(30,6,8,0.95)_70%,#150203_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#D9B48F]/10 to-transparent"
        />
        {/* Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Ghost background title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[8%] z-0 flex justify-center overflow-hidden px-3 sm:top-[6%]"
        >
          <div
            className="select-none whitespace-nowrap font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#F0D5BC] opacity-[0.06] [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
          >
            PROJECTS
          </div>
        </div>

        {/* Editorial header bar */}
        <header className="relative z-20 mx-auto w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-3 border-b border-[#D9B48F]/15 pb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F0D5BC]/70 sm:pb-4 sm:text-[10px] sm:tracking-[0.32em]">
            <AnimatePresence mode="wait">
              <motion.span
                key={`eyebrow-${safeProjects[currentIndex].id}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: LUXE_EASE }}
                className="truncate"
              >
                {eyebrow}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 text-right tracking-[0.18em] text-[#D9B48F]/75 sm:tracking-[0.3em]">
              PROJECTS · JINISH D
            </span>
          </div>
        </header>

        {/* Main Stage — horizontal flip-card carousel */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 min-h-0 flex-col justify-center px-3 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 sm:space-y-5"
          >
            {/* Section heading */}
            <motion.div variants={itemVariants} className="space-y-1 px-2">
              <div className="flex items-baseline gap-3">
                <span
                  className="text-[10px] font-semibold tabular-nums tracking-[0.24em]"
                  style={{ color: safeProjects[currentIndex].accent }}
                >
                  {formatIndex(currentIndex + 1)}
                </span>
                <h2
                  className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#F4E1CC]"
                  style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)' }}
                >
                  {title.split(' ')[0]}{' '}
                  <span style={{ color: safeProjects[currentIndex].accent }}>
                    {title.split(' ').slice(1).join(' ')}
                  </span>
                </h2>
                <span
                  className="ml-auto h-[1px] flex-1 bg-gradient-to-r from-[#D9B48F]/40 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-2xl text-[11px] leading-[1.65] text-[#F0D5BC]/60 sm:text-[12px]">
                {intro}
              </p>
            </motion.div>

            {/* Horizontal flip-card track */}
            <motion.div variants={itemVariants} className="relative">
              <div
                ref={trackRef}
                tabIndex={0}
                aria-label="Project cards, horizontally scrollable"
                className="project-track flex gap-1 overflow-x-auto overflow-y-hidden pb-3 pt-1 outline-none"
                onMouseEnter={pauseAuto}
                onMouseLeave={resumeAuto}
                onFocus={pauseAuto}
                onBlur={resumeAuto}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {safeProjects.map((project, i) => (
                  <FlipCard key={project.id} project={project} index={i} />
                ))}
                {/* Duplicate set for seamless looping while auto-scrolling */}
                {safeProjects.map((project, i) => (
                  <FlipCard
                    key={`dup-${project.id}`}
                    project={project}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Controls — Prev / Stepper / Next */}
        <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pb-4 sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
          <div className="flex items-center justify-between gap-4">
            {/* Prev */}
            <button
              type="button"
              onClick={() => goToSlide(currentIndex - 1)}
              aria-label="Previous project"
              className="group inline-flex cursor-pointer items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#F0D5BC]/70 transition-colors hover:text-[#F4E1CC] sm:text-[10px]"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              PREV
            </button>

            {/* Stepper */}
            <div className="mx-4 flex max-w-xs flex-1 items-center gap-3">
              <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#F0D5BC]">
                {formatIndex(currentIndex + 1)}
              </span>
              <div className="relative h-[1.5px] flex-1 overflow-hidden rounded-full bg-[#D9B48F]/20">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#D9B48F] to-[#F4E1CC] shadow-[0_0_10px_rgba(217,180,143,0.6)]"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                />
              </div>
              <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-[#D9B48F]/55">
                {formatIndex(total)}
              </span>
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={() => goToSlide(currentIndex + 1)}
              aria-label="Next project"
              className="group inline-flex cursor-pointer items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#F0D5BC]/70 transition-colors hover:text-[#F4E1CC] sm:text-[10px]"
            >
              NEXT
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          {/* Quick dot steppers for all projects */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {safeProjects.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to ${project.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? 'w-5 bg-[#D9B48F]'
                    : 'w-1.5 bg-[#D9B48F]/25 hover:bg-[#D9B48F]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scoped styles for the horizontal track */}
        <style>{`
          .project-track {
            /* NOTE: no scroll-behavior here — JS switches it on demand */
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;        /* Firefox */
            -ms-overflow-style: none;     /* legacy Edge / IE */
          }
          .project-track::-webkit-scrollbar {
            display: none;                /* Chrome, Safari, Edge */
            width: 0;
            height: 0;
          }
          .project-track:focus-visible {
            box-shadow: 0 0 0 1px rgba(217, 180, 143, 0.3);
            border-radius: 12px;
          }
        `}</style>
      </section>
    </MotionConfig>
  );
};

export default ProjectSection;