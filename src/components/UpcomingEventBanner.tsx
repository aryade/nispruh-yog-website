'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import WatermarkedImage from './WatermarkedImage';

interface UpcomingEventBannerProps {
  eventTag?: string;
  eventTitle?: string;
  eventDescription?: string;
  eventDetails?: string[];
  eventImage?: string;
  eventImageAlt?: string;
  ctaHref?: string;
  ctaLabel?: string;
  gradientColors?: string;
}

export function UpcomingEventBanner({
  eventTag = 'Upcoming live session · 21 December 2026',
  eventTitle = 'World Meditation Day',
  eventDescription = "Join us for a live meditation session on World Meditation Day. 'When the mind becomes silent, the soul begins to speak.' — A sacred gathering in the lineage of Mahavatar Babaji.",
  eventDetails = [
    'Format: YouTube Live worldwide',
    'India Time: 8:30 – 9:00 AM IST',
    'Finland Time: 5:00 – 5:30 AM',
  ],
  eventImage = '/images/events/world-meditation-day-2026.jpg',
  eventImageAlt = 'World Meditation Day — Live meditation session, 21 December 2026',
  ctaHref = 'https://www.youtube.com/live/xuK20fS-jrk?si=piC8XV0V_rqEB_7o',
  ctaLabel = 'Watch on YouTube',
  gradientColors = 'linear-gradient(135deg, #93C572 0%, #7CB54D 60%, #5F7A61 100%)',
}: UpcomingEventBannerProps) {
  const isExternalCta = /^https?:\/\//.test(ctaHref);

  return (
    <section
      aria-labelledby="upcoming-event-banner-heading"
      className="relative py-12 md:py-20 overflow-hidden"
      style={{ background: gradientColors }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 md:space-y-6 order-2 md:order-1"
          >
            {/* Tag */}
            <div className="inline-block">
              <span
                className="text-xs md:text-sm font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: '#FFF',
                }}
              >
                {eventTag}
              </span>
            </div>

            {/* Heading */}
            <h2 id="upcoming-event-banner-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {eventTitle}
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-md">
              {eventDescription}
            </p>

            {/* Details */}
            <div className="flex flex-col gap-3 text-white pt-2">
              {eventDetails.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="font-medium">{detail}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="pt-4">
              <Link
                href={ctaHref}
                target={isExternalCta ? "_blank" : undefined}
                rel={isExternalCta ? "noopener noreferrer" : undefined}
                className="btn btn-primary"
              >
                {ctaLabel}
              </Link>
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex justify-center order-1 md:order-2"
          >
            <div className="relative w-full max-w-sm md:max-w-none">
              <WatermarkedImage
                src={eventImage}
                alt={eventImageAlt}
                width={600}
                height={850}
                priority
                className="w-full h-auto rounded-lg shadow-2xl"
                style={{
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
