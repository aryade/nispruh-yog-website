import Link from "next/link";
import Image from "next/image";
import { EVENTS } from "@/app/events-retreats/eventsData";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ eventId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { eventId } = await params;
  const event = EVENTS.find((e) => e.id === eventId);

  if (!event) {
    return { title: "Event not found" };
  }

  return {
    title: `${event.title} — Photo Album | Kriya Yoga`,
    description: `Photo gallery from ${event.title} held on ${event.dateLabel}.`,
    openGraph: {
      title: `${event.title} — Photo Album`,
      description: `Photo gallery from the event`,
      type: "website",
      url: `${SITE_URL}/event-albums/${eventId}`,
      images: event.albumImages ? [{ url: event.albumImages[0] }] : [],
    },
  };
}

export default async function EventAlbumPage({ params }: Props) {
  const { eventId } = await params;
  const event = EVENTS.find((e) => e.id === eventId);

  if (!event || !event.albumImages || event.albumImages.length === 0) {
    notFound();
  }

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen">
      {/* Hero */}
      <section className="py-16 sm:py-20 border-b border-[var(--border-soft)]/50">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href="/events-retreats"
            className="inline-flex items-center gap-2 text-[0.85rem] text-[var(--pista-green)] font-medium mb-6 hover:opacity-70 transition-opacity"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M10 4L6 8l4 4" />
            </svg>
            Back to events
          </Link>

          <h1 className="text-[clamp(2rem,5vw,2.8rem)] font-semibold leading-tight text-[var(--text-heading)] mb-3">
            {event.title}
          </h1>
          <p className="text-[1rem] text-[var(--text-muted)] mb-6 max-w-[55ch]">
            {event.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-[0.9rem]">
            <div>
              <span className="text-[var(--text-muted)]/60 text-[0.8rem] uppercase tracking-wide">Date</span>
              <p className="text-[var(--text-heading)] font-medium mt-1">{event.dateLabel}</p>
            </div>
            <div>
              <span className="text-[var(--text-muted)]/60 text-[0.8rem] uppercase tracking-wide">Location</span>
              <p className="text-[var(--text-heading)] font-medium mt-1">{event.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="text-[0.75rem] uppercase tracking-[0.2em] text-[var(--pista-green)] font-semibold mb-12">
            Photo gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {event.albumImages.map((image, idx) => (
              <div
                key={idx}
                className="group relative aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--border-soft)]/20 border border-[var(--border-soft)]/40"
              >
                <Image
                  src={image}
                  alt={`${event.title} - Photo ${idx + 1}`}
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  priority={idx < 2}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 border-t border-[var(--border-soft)]/50">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h2 className="text-[1.2rem] font-semibold text-[var(--text-heading)] mb-4">
            Interested in future events?
          </h2>
          <p className="text-[0.95rem] text-[var(--text-muted)] mb-8 max-w-[50ch] mx-auto">
            Get notified about upcoming retreats, workshops and gatherings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events-retreats"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border-soft)]/60 text-[0.88rem] font-medium text-[var(--text-heading)] hover:bg-[var(--bg-secondary)] transition-colors duration-300"
            >
              Explore events
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--pista-green)] text-white text-[0.88rem] font-medium hover:opacity-90 transition-opacity duration-300"
            >
              Join the mailing list
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
