'use client';

import React, { useState, useCallback, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence, Variants, MotionConfig } from 'framer-motion';

/* ---------- Types ---------- */

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: React.ReactNode;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  email?: string;
  phone?: string;
  location?: string;
  whatsappNumber?: string;
  channels?: ContactChannel[];
  socials?: SocialLink[];
}

type FormStatus = 'idle' | 'success' | 'error';

/* ---------- Defaults ---------- */

const LUXE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEFAULT_EMAIL = 'jinish070@gmail.com';
const DEFAULT_PHONE = '+971 54 429 8684';
const DEFAULT_LOCATION = 'Dubai, UAE';
const DEFAULT_WHATSAPP = '971544298684';

const DEFAULT_SOCIALS: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/jinish-d-574a1a345' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/jinijinish' },
  { id: 'portfolio', label: 'Portfolio', href: 'https://jinijinish.github.io/portfolio/' },
];

/* ---------- Icons ---------- */

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

/* ---------- Variants ---------- */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: LUXE_EASE },
  },
};

/* ---------- Validation ---------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const validate = (data: ContactFormData): FieldErrors => {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = 'Name is required';
  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Enter a valid email';
  if (!data.subject.trim()) errors.subject = 'Subject is required';
  if (!data.message.trim()) errors.message = 'Message is required';
  else if (data.message.trim().length < 10) errors.message = 'Message is too short';
  return errors;
};

/* ---------- WhatsApp builder ---------- */

const buildWhatsAppMessage = (data: ContactFormData): string => {
  return [
    `*New enquiry — ${data.subject.trim()}*`,
    '',
    `*Name:* ${data.name.trim()}`,
    `*Email:* ${data.email.trim()}`,
    '',
    '*Message:*',
    data.message.trim(),
  ].join('\n');
};

const buildWhatsAppUrl = (number: string, text: string): string => {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
};

/* ---------- Main Component ---------- */

export const ContactSection: React.FC<ContactSectionProps> = ({
  eyebrow = 'GET IN TOUCH',
  title = 'CONTACT',
  intro = 'Have a project in mind, a role to fill, or just want to say hello? Drop me a message — it opens straight in WhatsApp and I usually reply within 24 hours.',
  email = DEFAULT_EMAIL,
  phone = DEFAULT_PHONE,
  location = DEFAULT_LOCATION,
  whatsappNumber = DEFAULT_WHATSAPP,
  channels,
  socials = DEFAULT_SOCIALS,
}) => {
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const whatsappDigits = whatsappNumber.replace(/\D/g, '');

  const resolvedChannels: ContactChannel[] =
    channels ??
    [
      { id: 'email', label: 'Email', value: email, href: `mailto:${email}`, icon: <MailIcon /> },
      { id: 'phone', label: 'Phone', value: phone, href: `tel:${phone.replace(/\s+/g, '')}`, icon: <PhoneIcon /> },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: phone,
        href: `https://wa.me/${whatsappDigits}`,
        icon: <WhatsAppIcon />,
      },
      { id: 'location', label: 'Location', value: location, icon: <PinIcon /> },
    ];

  const updateField = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      if (status !== 'idle') setStatus('idle');
    },
    [status]
  );

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const nextErrors = validate(form);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) {
        setStatus('error');
        return;
      }

      const text = buildWhatsAppMessage(form);
      const url = buildWhatsAppUrl(whatsappDigits, text);

      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) {
        window.location.href = url;
      }

      setStatus('success');
    },
    [form, whatsappDigits]
  );

  return (
    <MotionConfig reducedMotion="user">
      {/*
        ✅ MOBILE SCROLL FIX
        - Mobile (< md): the section is exactly one dynamic viewport tall (100dvh) and clips,
          while the INNER wrapper below is the scroll container (overflow-y-auto).
          This works even if a parent has `overflow: hidden` or a fixed height.
        - Desktop (md+): section grows naturally, no inner scroll (unchanged behaviour).
        - Background layers are `absolute` (not `fixed`) so they never fight with scrolling.
      */}
      <section
        id="contact"
        aria-label="Contact"
        className="relative w-full h-[100dvh] md:h-auto md:min-h-[100svh] overflow-hidden md:overflow-visible bg-[#2A0708] text-[#F0D5BC]"
      >
        {/* Cinematic lighting layers (absolute, stay pinned behind the scroller) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_60%_25%,rgba(150,38,42,0.4),rgba(30,6,8,0.95)_70%,#150203_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-40 bg-gradient-to-b from-[#D9B48F]/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[28%] bg-gradient-to-r from-[#0A0102]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[28%] bg-gradient-to-l from-[#0A0102]/70 to-transparent"
        />
        {/* Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* ✅ SCROLL CONTAINER (mobile only scrolls; desktop is normal flow) */}
        <div
          data-lenis-prevent
          data-scroll-lock-scrollable
          className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y md:h-auto md:overflow-visible"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Ghost background title */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[2%] sm:top-[3%] z-0 flex justify-center overflow-hidden px-3"
          >
            <div
              className="font-serif font-normal uppercase leading-[0.8] tracking-[-0.03em] text-[#F0D5BC] opacity-[0.06] whitespace-nowrap select-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
              style={{ fontSize: 'clamp(3rem, 15vw, 170px)' }}
            >
              {title}
            </div>
          </div>

          {/* Header bar */}
          <header className="relative z-20 mx-auto w-full max-w-7xl px-5 pt-4 sm:px-10 sm:pt-6 lg:px-16 lg:pt-8">
            <div className="flex items-center justify-between gap-3 border-b border-[#D9B48F]/15 pb-3 sm:pb-4 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#F0D5BC]/70">
              <span className="truncate">{eyebrow}</span>
              <span className="shrink-0 tracking-[0.18em] sm:tracking-[0.3em] text-right text-[#D9B48F]/75">
                {title} · JINISH D
              </span>
            </div>
          </header>

          {/* Main content */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* LEFT: Intro + channels (5 cols) */}
              <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-8">
                <div className="space-y-4">
                  <h2
                    className="font-serif font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#F4E1CC]"
                    style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3rem)' }}
                  >
                    Let&rsquo;s build
                    <br />
                    something great.
                  </h2>
                  <span className="block h-[1.5px] w-14 sm:w-16 bg-gradient-to-r from-[#D9B48F] to-transparent origin-left" />
                  <p className="text-[12.5px] sm:text-sm leading-[1.7] text-[#F0D5BC]/75 max-w-md">
                    {intro}
                  </p>
                </div>

                {/* Contact channels */}
                <ul className="space-y-3">
                  {resolvedChannels.map((ch) => {
                    const content = (
                      <>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9B48F]/25 bg-[#D9B48F]/5 text-[#D9B48F]">
                          {ch.icon}
                        </span>
                        <span className="min-w-0 flex flex-col">
                          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D9B48F]/60">
                            {ch.label}
                          </span>
                          <span className="truncate text-[12.5px] sm:text-[13px] text-[#F0D5BC]/85">
                            {ch.value}
                          </span>
                        </span>
                      </>
                    );
                    return (
                      <li key={ch.id}>
                        {ch.href ? (
                          <a
                            href={ch.href}
                            target={ch.id === 'whatsapp' ? '_blank' : undefined}
                            rel={ch.id === 'whatsapp' ? 'noopener noreferrer' : undefined}
                            className="group flex items-center gap-3 rounded-lg px-1 py-1 -mx-1 transition-colors hover:bg-[#D9B48F]/5"
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="flex items-center gap-3 px-1 py-1">{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Socials */}
                <div className="space-y-2">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D9B48F]/60">
                    ELSEWHERE
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {socials.map((s) => (
                      <a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#D9B48F]/20 bg-[#D9B48F]/5 px-3 py-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#F0D5BC]/80 transition-colors hover:border-[#D9B48F]/50 hover:text-[#F4E1CC]"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* RIGHT: Form (7 cols) */}
              <motion.div variants={itemVariants} className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-[#D9B48F]/20 bg-[#0A0102]/40 p-5 sm:p-7 lg:p-8 backdrop-blur-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                    <Field
                      id="contact-name"
                      label="Name"
                      value={form.name}
                      error={errors.name}
                      onChange={(v) => updateField('name', v)}
                      autoComplete="name"
                    />
                    <Field
                      id="contact-email"
                      label="Email"
                      type="email"
                      value={form.email}
                      error={errors.email}
                      onChange={(v) => updateField('email', v)}
                      autoComplete="email"
                    />
                    <div className="sm:col-span-2">
                      <Field
                        id="contact-subject"
                        label="Subject"
                        value={form.subject}
                        error={errors.subject}
                        onChange={(v) => updateField('subject', v)}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Field
                        id="contact-message"
                        label="Message"
                        value={form.message}
                        error={errors.message}
                        onChange={(v) => updateField('message', v)}
                        textarea
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#F0D5BC]/45">
                      Opens in WhatsApp · reply within 24h
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#D9B48F]/50 bg-[#D9B48F]/10 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4E1CC] transition-all duration-300 hover:border-[#D9B48F] hover:bg-[#D9B48F]/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <span className="text-[#25D366]">
                        <WhatsAppIcon />
                      </span>
                      SEND VIA WHATSAPP
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </button>
                  </div>

                  {/* Status region */}
                  <div aria-live="polite" className="min-h-[1.25rem] mt-3">
                    <AnimatePresence mode="wait">
                      {status === 'success' && (
                        <motion.p
                          key="success"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-[11px] text-[#D9B48F]"
                        >
                          ✓ WhatsApp opened — finish sending from your app.
                        </motion.p>
                      )}
                      {status === 'error' && (
                        <motion.p
                          key="error"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-[11px] text-[#C77A6B]"
                        >
                          Please fill in all fields correctly before sending.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          </div>

          {/* Footer strip (extra bottom padding so nothing hides behind phone UI bars) */}
          <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-6 lg:px-16 lg:pb-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#D9B48F]/10 pt-4 text-[9px] uppercase tracking-[0.22em] text-[#F0D5BC]/40">
              <span suppressHydrationWarning>© {year ?? ''} Jinish D</span>
              <span>Dubai, UAE · Available immediately</span>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

/* ---------- Field subcomponent ---------- */

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  textarea?: boolean;
}

const Field: React.FC<FieldProps> = ({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  textarea,
}) => {
  const describedBy = error ? `${id}-error` : undefined;
  const common =
    'peer w-full bg-transparent border-b outline-none px-0 pt-5 pb-2.5 text-[16px] sm:text-[13px] text-[#F4E1CC] placeholder-transparent transition-colors duration-300';

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${common} resize-none ${
            error ? 'border-[#C77A6B]' : 'border-[#D9B48F]/25 focus:border-[#D9B48F]'
          }`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${common} ${
            error ? 'border-[#C77A6B]' : 'border-[#D9B48F]/25 focus:border-[#D9B48F]'
          }`}
        />
      )}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 top-0 text-[9px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ${
          error ? 'text-[#C77A6B]' : 'text-[#D9B48F]/60'
        }`}
      >
        {label}
      </label>
      {error && (
        <p id={describedBy} className="mt-1.5 text-[10px] text-[#C77A6B]">
          {error}
        </p>
      )}
    </div>
  );
};

export default ContactSection;