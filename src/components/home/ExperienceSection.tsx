'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, Variants, MotionConfig } from 'framer-motion';

/* ---------- Types ---------- */

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: string;
}

export interface ExperienceSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  experiences?: Experience[];
}

/* ---------- Defaults (aligned to CV) ---------- */

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 'fullstack-developer',
    role: 'Full Stack Developer',
    company: 'Orangemegasoftware Pvt Ltd',
    location: 'Remote · Dubai, UAE',
    period: 'Dec 2024 — Present',
    type: 'Full-time',
    description:
      'Building and maintaining production web platforms end-to-end — from REST APIs and Kafka-powered microservices to SEO-optimized Next.js frontends serving thousands of real users.',
    highlights: [
      'Readers Inspiration — Next.js SSR/SSG news platform, 45% faster loads, 10,000+ monthly visitors',
      'JobSeekers Portal — 3 apps (seekers, companies, admin) on one shared Kafka + Node.js API',
      'Lead Management System — Django + DRF, JWT/RBAC, used daily by 50+ staff, 99.9% uptime',
      'Real-time features with Socket.io (+40% interaction); Cloudflare CDN, R2 & Docker deployments',
    ],
    stack: [
      'React', 'Next.js', 'Node.js', 'Express', 'Django', 'DRF',
      'Kafka', 'Socket.io', 'Docker', 'PostgreSQL', 'MongoDB', 'Cloudflare',
    ],
    accent: '#D9B48F',
  },
  {
    id: 'timira-dayspa',
    role: 'Frontend Developer',
    company: 'Timira Day Spa',
    location: 'Bengaluru, India',
    period: '2023 — 2024',
    type: 'Contract',
    description:
      'Designed and delivered a responsive marketing website for a Bengaluru day spa — cataloguing 25+ therapies with clear CTAs and mobile-first layouts.',
    highlights: [
      'Built a responsive site with Home, Services, About and Contact pages',
      'Presented 25+ massage and wellness therapies in a clear service catalogue with Book Now CTAs',
      'Added contact section (address, phone, email) so customers can reach the spa easily',
      'Live in production at timiradayspa.in with mobile-first responsive design',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    accent: '#C77A6B',
  },
  {
    id: 'junior-developer',
    role: 'Junior Developer',
    company: 'Software Innovations',
    location: 'India · On-site',
    period: '2021 — 2022',
    type: 'Full-time',
    description:
      'Started as a developer learning production workflows — contributing to frontend builds, fixing bugs, and gradually taking ownership of full features.',
    highlights: [
      'Contributed to React and vanilla JavaScript frontend builds',
      'Learned Git workflows, code reviews, and API integration',
      'Built foundational skills in HTML, CSS, JavaScript, and Node.js',
      'Grew into owning full-stack features within the first year',
    ],
    stack: ['JavaScript', 'React', 'Node.js', 'Git', 'HTML5', 'CSS3'],
    accent: '#E0A87A',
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

const slideVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 60 : -60,
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: LUXE_EASE },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -50 : 50,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.4, ease: LUXE_EASE },
  }),
};

const formatIndex = (num: number): string => String(num).padStart(2, '0');

/* ---------- Main Component ---------- */

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  eyebrow = 'CAREER PATH',
  title = 'EXPERIENCE',
  intro = 'A track record of shipping production-grade web platforms — from schema design and APIs to pixel-perfect, SEO-optimized frontends that serve real users.',
  experiences = DEFAULT_EXPERIENCES,
}) => {
  const safeExperiences = experiences.length > 0 ? experiences : DEFAULT_EXPERIENCES;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const total = safeExperiences.length;
  const activeIndex = ((currentIndex % total) + total) % total;
  const activeExp = safeExperiences[activeIndex];

  const goToSlide = useCallback(
    (nextIdx: number, dir: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === activeIndex && dir === 0) return;
      setDirection(dir === 0 ? 1 : dir);
      setCurrentIndex(normalized);
    },
    [total, activeIndex]
  );

  const goPrev = () => goToSlide(activeIndex - 1, -1);
  const goNext = () => goToSlide(activeIndex + 1, 1);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
        aria-label="Professional experience"
        aria-roledescription="carousel"
        className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#2A0708] text-[#F0D5BC] flex flex-col"
      >
        {/* Cinematic lighting layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_30%,rgba(150,38,42,0.42),rgba(30,6,8,0.95)_70%,#150203_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#D9B48F]/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[28%] bg-gradient-to-r from-[#0A0102]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[28%] bg-gradient-to-l from-[#0A0102]/70 to-transparent"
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

        {/* Ghost background title (behind content, non-interactive) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[4%] sm:top-[3%] z-0 flex justify-center overflow-hidden px-3"
        >
          <div
            className="font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#F0D5BC] opacity-[0.06] whitespace-nowrap select-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
            style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
          >
            {title}
          </div>
        </div>

        {/* Editorial header bar */}
        <header className="relative z-20 mx-auto w-full max-w-[90%] lg:max-w-[90%] shrink-0 px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
          <div className="flex items-center justify-between gap-3 border-b border-[#D9B48F]/15 pb-3 sm:pb-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#F0D5BC]/70">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.span
                key={`eyebrow-${activeExp.id}`}
                custom={direction}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: LUXE_EASE }}
                className="truncate"
              >
                {eyebrow}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 tracking-[0.18em] sm:tracking-[0.3em] text-right text-[#D9B48F]/75">
              {title} · JINISH D
            </span>
          </div>
        </header>

        {/* Main Stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 min-h-0 items-center px-5 py-3 sm:px-10 sm:py-4 lg:px-16 lg:py-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`slide-${activeExp.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full will-change-transform"
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${total}: ${activeExp.role} at ${activeExp.company}`}
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* LEFT: Role info (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  <motion.div variants={itemVariants} className="space-y-2">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="text-[10px] font-semibold tracking-[0.24em] tabular-nums"
                        style={{ color: activeExp.accent }}
                      >
                        {formatIndex(activeIndex + 1)}
                      </span>
                      <h2
                        className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#F4E1CC]"
                        style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)' }}
                      >
                        {activeExp.role}
                      </h2>
                    </div>
                    <p
                      className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: activeExp.accent }}
                    >
                      {activeExp.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#F0D5BC]/50">
                      <span>{activeExp.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeExp.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeExp.type}</span>
                    </div>
                  </motion.div>

                  <motion.span
                    variants={itemVariants}
                    className="block h-[1.5px] w-14 sm:w-16 bg-gradient-to-r from-[#D9B48F] to-transparent origin-left"
                  />

                  <motion.p
                    variants={itemVariants}
                    className="text-[12px] sm:text-[13px] lg:text-sm leading-[1.7] text-[#F0D5BC]/80 max-w-2xl"
                  >
                    {activeExp.description}
                  </motion.p>

                  <motion.ul variants={itemVariants} className="space-y-2.5 sm:space-y-3">
                    {activeExp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1 text-[10px]"
                          style={{ color: activeExp.accent }}
                        >
                          ✦
                        </span>
                        <span className="text-[11.5px] sm:text-[12.5px] leading-[1.6] text-[#F0D5BC]/75">
                          {item}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                </div>

                {/* RIGHT: Stack tags (5 cols) */}
                <motion.div
                  variants={itemVariants}
                  className="lg:col-span-5 flex flex-col justify-center"
                >
                  <div className="rounded-xl border border-[#D9B48F]/20 bg-[#0A0102]/40 p-4 sm:p-6 backdrop-blur-sm max-h-[50vh] overflow-y-auto">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D9B48F]/60 mb-3">
                      TECH STACK
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeExp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-full border border-[#D9B48F]/20 bg-[#D9B48F]/5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#F0D5BC]/80 backdrop-blur-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-4 h-[1.5px] w-full rounded-full"
                      style={{
                        background: `linear-gradient(to right, ${activeExp.accent}, transparent)`,
                      }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Controls */}
        <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pb-4 sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous experience"
              className="group inline-flex items-center gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F0D5BC]/70 hover:text-[#F4E1CC] transition-colors cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              PREV
            </button>

            <div className="flex items-center gap-3 flex-1 max-w-xs mx-4">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F0D5BC] tabular-nums">
                {formatIndex(activeIndex + 1)}
              </span>
              <div className="relative h-[1.5px] flex-1 bg-[#D9B48F]/20 overflow-hidden rounded-full">
                <motion.div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#D9B48F] to-[#F4E1CC] shadow-[0_0_10px_rgba(217,180,143,0.6)]"
                  animate={{ scaleX: (activeIndex + 1) / total }}
                  transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D9B48F]/55 tabular-nums">
                {formatIndex(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next experience"
              className="group inline-flex items-center gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F0D5BC]/70 hover:text-[#F4E1CC] transition-colors cursor-pointer"
            >
              NEXT
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Experience slides">
            {safeExperiences.map((exp, i) => (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                aria-current={i === activeIndex ? 'true' : undefined}
                onClick={() => goToSlide(i, i > activeIndex ? 1 : i < activeIndex ? -1 : 0)}
                aria-label={`Go to ${exp.role} at ${exp.company}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-5 bg-[#D9B48F]'
                    : 'w-1.5 bg-[#D9B48F]/25 hover:bg-[#D9B48F]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ExperienceSection;