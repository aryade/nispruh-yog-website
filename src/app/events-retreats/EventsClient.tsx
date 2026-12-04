"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import WatermarkedImage from "../../components/WatermarkedImage";
import { EVENTS, TYPE_COLOUR, type Event, type EventType } from "./eventsData";

/* ── animation variants ───────────────────────────────────────────── */
const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const STAGGER: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

/* ── data ─────────────────────────────────────────────────────────── */
const UPCOMING = EVENTS.filter((e) => !e.past);
const PAST     = EVENTS.filter((e) => e.past);

/* ── sub-components ───────────────────────────────────────────────── */
function SpotsBar({ left, total }: { left: number; total: number }) {
  const pct = Math.round(((total - left) / total) * 100);
  return (
    <div className="mt-1">
      <div className="h-1 w-full rounded-full bg-[var(--border-soft)]/50 overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--pista-green)]/50 transition-all duration-500"
          style={{ width: `${pct}%` }}
          aria-hidden="true"
        />
      </div>
      <p className="mt-1 text-[0.72rem] text-[var(--text-muted)]">
        {left} {left === 1 ? "place" : "places"} remaining
      </p>
    </div>
  );
}

function EventCard({ event, variants }: { event: Event; variants: Variants }) {
  const accent = event.accentColor || TYPE_COLOUR[event.type];
  const isExternalCta = /^https?:\/\//.test(event.cta.href);
  const isOpen = !event.past || (event.past && isExternalCta);

  return (
    <motion.article
      variants={variants}
      aria-labelledby={`event-${event.id}-title`}
      className={[
        "rounded-2xl border overflow-hidden transition-shadow duration-300",
        isOpen
          ? "border-[var(--border-soft)]/60 bg-white hover:shadow-[0_10px_40px_rgba(31,42,68,0.08)]"
          : "border-[var(--border-soft)]/40 bg-[var(--bg-primary)]/60 opacity-70",
      ].join(" ")}
    >
      {/* Accent stripe */}
      <div className="h-[3px]" style={{ background: accent }} aria-hidden="true" />

      {/* Image (if present) */}
      {event.image && (
        <div className="relative w-full flex justify-center bg-[var(--border-soft)]/20">
          <WatermarkedImage
            src={event.image}
            alt={event.title}
            width={800}
            height={1000}
            className="w-auto h-auto max-h-[34rem] sm:max-h-[40rem] object-contain"
            priority={event.isUpcoming}
          />
        </div>
      )}

      <div className={event.image ? "grid grid-cols-1 lg:grid-cols-[1fr_220px]" : "grid grid-cols-1 lg:grid-cols-[1fr_220px]"}>

        {/* ── Main content ─────────────────────────────────────── */}
        <div className="p-7 sm:p-8">
          {/* Type + badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span
              className="text-[0.65rem] uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-full"
              style={{ color: accent, background: `${accent}14` }}
            >
              {event.type}
            </span>
            {event.isUpcoming && (
              <span className="text-[0.65rem] uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-full text-white"
                style={{ background: accent }}>
                Upcoming
              </span>
            )}
            {event.past && (
              <span className="text-[0.65rem] uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-full text-[var(--text-muted)] bg-[var(--border-soft)]/40">
                Past event
              </span>
            )}
          </div>

          <h2
            id={`event-${event.id}-title`}
            className="text-[1.1rem] font-semibold text-[var(--text-heading)] leading-snug mb-1"
          >
            {event.title}
          </h2>
          <p className="text-[0.85rem] text-[var(--text-muted)] mb-5">{event.subtitle}</p>

          <p className="text-[0.9rem] leading-[1.8] text-[#5a5a5a] mb-6 max-w-[58ch]">
            {event.description}
          </p>

          {/* Highlights */}
          <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-6">
            {event.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[0.82rem] text-[var(--text-muted)]">
                <span
                  className="mt-[0.35rem] w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: accent }}
                  aria-hidden="true"
                />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Sidebar ──────────────────────────────────────────── */}
        <div
          className="flex flex-col justify-between p-7 border-t lg:border-t-0 lg:border-l border-[var(--border-soft)]/40"
          style={{ background: `${accent}07` }}
        >
          <dl className="flex flex-col gap-5 mb-8">
            {/* Date */}
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] font-semibold text-[var(--text-muted)]/60 mb-0.5">
                Date
              </dt>
              <dd>
                <time dateTime={event.dateISO} className="text-[0.9rem] font-semibold text-[var(--text-heading)]">
                  {event.dateLabel}
                </time>
              </dd>
            </div>

            {/* Location */}
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] font-semibold text-[var(--text-muted)]/60 mb-0.5">
                Location
              </dt>
              <dd>
                <p className="text-[0.9rem] font-medium text-[var(--text-heading)]">{event.location}</p>
                <p className="text-[0.78rem] text-[var(--text-muted)] mt-0.5">{event.locationDetail}</p>
              </dd>
            </div>

            {/* Duration */}
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] font-semibold text-[var(--text-muted)]/60 mb-0.5">
                Duration
              </dt>
              <dd className="text-[0.9rem] font-medium text-[var(--text-heading)]">{event.duration}</dd>
            </div>

            {/* Price */}
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] font-semibold text-[var(--text-muted)]/60 mb-0.5">
                Investment
              </dt>
              <dd className="text-[0.9rem] font-medium text-[var(--text-heading)]">{event.price}</dd>
            </div>

            {/* Spots remaining */}
            {isOpen && event.spotsLeft !== null && (
              <div>
                <dt className="text-[0.65rem] uppercase tracking-[0.14em] font-semibold text-[var(--text-muted)]/60 mb-0.5">
                  Availability
                </dt>
                <dd>
                  <SpotsBar left={event.spotsLeft} total={event.spotsTotal} />
                </dd>
              </div>
            )}
          </dl>

          {/* CTA */}
          <Link
            href={event.cta.href}
            target={isExternalCta ? "_blank" : undefined}
            rel={isExternalCta ? "noopener noreferrer" : undefined}
            className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full text-[0.85rem] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 group ${event.type === "Retreat" ? "text-white dark:text-[#121018] dark:font-semibold" : "text-white"}`}
            style={{ background: isOpen ? accent : "#a0a0a0" }}
            aria-disabled={!isOpen}
            onMouseEnter={(e) => {
              if (isOpen) (e.currentTarget as HTMLElement).style.filter = "brightness(0.88)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.filter = "brightness(1)";
            }}
          >
            {event.cta.label}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round"
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ── page ─────────────────────────────────────────────────────────── */
export default function EventsClient() {
  return (
    <div className="bg-[var(--bg-primary)]">

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        aria-labelledby="events-heading"
        className="relative pt-20 pb-24 overflow-hidden border-b border-[var(--border-soft)]/50"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-20 -right-20 w-[50vw] h-[50vw] max-w-[580px] rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, rgba(95,122,97,0.16) 0%, transparent 68%)" }} />
          <div className="absolute bottom-0 left-0 w-[35vw] h-[35vw] max-w-[400px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, rgba(214,167,94,0.2) 0%, transparent 65%)" }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <motion.div variants={STAGGER} initial="hidden" animate="show">
            <motion.p variants={FADE_UP}
              className="text-[0.72rem] uppercase tracking-[0.22em] text-[var(--pista-green)] font-semibold mb-6">
              Gather. Sit. Return.
            </motion.p>
            <motion.h1
              id="events-heading"
              variants={FADE_UP}
              className="text-[clamp(2.2rem,5vw,3.2rem)] font-semibold leading-[1.12] tracking-tight text-[var(--text-heading)] mb-6"
            >
              Events &amp;
              <br />
              <span className="text-[var(--pista-green)]">Retreats</span>
            </motion.h1>
            <motion.p variants={FADE_UP}
              className="text-[1.02rem] leading-[1.85] text-[var(--text-muted)] max-w-[44ch]">
              Periodic gatherings held as invitations — not obligations. Each is
              an opportunity to go deeper in good company, or simply to rest in
              shared silence.
            </motion.p>
          </motion.div>

          {/* Legend */}
          <motion.div
            variants={STAGGER}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-3"
            aria-label="Event types"
          >
            {(Object.entries(TYPE_COLOUR) as [EventType, string][]).map(([type, color]) => (
              <motion.span
                key={type}
                variants={FADE_UP}
                className="flex items-center gap-2.5 text-[0.78rem] text-[var(--text-muted)] dark:text-[var(--c-heading)] bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-soft)]/60 dark:border-[var(--border-soft)]/90 rounded-full px-3.5 py-1.5"
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} aria-hidden="true" />
                {type}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Upcoming events ────────────────────────────────────── */}
      <section aria-labelledby="upcoming-heading" className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.h2
            id="upcoming-heading"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            viewport={{ once: true }}
            className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--pista-green)] font-semibold mb-10"
          >
            Upcoming
          </motion.h2>

          {UPCOMING.length > 0 ? (
            <motion.div
              variants={STAGGER}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col gap-8"
            >
              {UPCOMING.map((event) => (
                <EventCard key={event.id} event={event} variants={FADE_UP} />
              ))}
            </motion.div>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
              viewport={{ once: true }}
              className="text-[0.95rem] leading-[1.85] text-[var(--text-muted)] max-w-[52ch]"
            >
              No upcoming events are scheduled at the moment. New gatherings are
              announced by email — join the mailing list below to be the first
              to know.
            </motion.p>
          )}
        </div>
      </section>

      {/* ── Past events ────────────────────────────────────────── */}
      {PAST.length > 0 && (
        <section
          aria-labelledby="past-heading"
          className="py-16 border-t border-[var(--border-soft)]/50"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.h2
              id="past-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
              viewport={{ once: true }}
              className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--text-muted)]/60 font-semibold mb-10"
            >
              Past events
            </motion.h2>

            <motion.div
              variants={STAGGER}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col gap-6"
            >
              {PAST.map((event) => (
                <EventCard key={event.id} event={event} variants={FADE_UP} />
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Mailing list note ──────────────────────────────────── */}
      <section className="py-20 bg-[var(--text-heading)] border-t border-white/[0.06]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            viewport={{ once: true }}
          >
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--pista-green)] font-semibold mb-6">
              Stay informed — quietly
            </p>
            <p className="text-[1rem] leading-[1.85] text-white/65 max-w-[44ch] mx-auto mb-10">
              New events are announced by email — infrequently, without noise.
              Write to us with the subject line &ldquo;Add me to the list&rdquo;
              and we will let you know when something is coming.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--pista-green)] text-white text-[0.88rem] font-medium tracking-wide hover:bg-[#4e6851] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pista-green)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--text-heading)] group"
            >
              Get notified
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round"
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
