'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import WatermarkedImage from './WatermarkedImage';

interface UpcomingEventBannerProps {
  ctaHref?: string;
  ctaLabel?: string;
}

export function UpcomingEventBanner({ ctaHref = '/contact?event=timeless-path-of-yog-october-2026', ctaLabel = 'Get event info' }: UpcomingEventBannerProps) {
  const isExternalCta = /^https?:\/\//.test(ctaHref);

  return (
    <section
      aria-labelledby="upcoming-event-banner-heading"
      className="relative py-12 md:py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1F4A2E 0%, #3E6B45 60%, #5F7A61 100%)',
      }}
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
                Upcoming discourse · 30 October 2026
              </span>
            </div>

            {/* Heading */}
            <h2 id="upcoming-event-banner-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Explore the Timeless Path of Yog
            </h2>

            {/* Subtext */}
            <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-md">
              Explore the 5,000-year-old Yog tradition with Paramhans Shri Nispruh Spandan,
              an enlightened Kriyayogi in the sacred lineage of Mahavatar Babaji.
            </p>

            <p className="text-sm md:text-base text-white/90 leading-relaxed max-w-md">
              Open session — all are welcome. Discover Kriyayog and spiritual traditions.
            </p>

            {/* Details row */}
            <div className="flex flex-col gap-3 text-white pt-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Location:</span>
                <span className="font-medium">Espoo International School, Class B208</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Address:</span>
                <span className="font-medium">Lillhemtintie 1, 02250 Espoo</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Time:</span>
                <span className="font-medium">17:00 – 19:00 · 30 October 2026</span>
              </div>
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
                src="/images/events/timeless-path-of-yog-october-2026.jpeg"
                alt="Explore the Timeless Path of Yog — discourse by Paramhans Swami Nispruh Spandan, 30 October 2026, Espoo International School"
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
