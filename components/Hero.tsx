'use client';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '@/lib/site';
import ScrollSketch from './ScrollSketch';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 400], reduce ? [0, 0] : [0, -32]);
  const textOpacity = useTransform(scrollY, [0, 350], [1, 0]);
  const sketchY = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, 80]);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--cursor-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--cursor-y', `${e.clientY - rect.top}px`);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [reduce]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-canvas isolate pt-[68px] sm:pt-[76px]"
      aria-label="Willkommen bei Geigenbau Reutterer"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_30%,rgba(168,106,47,0.10),transparent_55%)]" />
      <div className="absolute inset-0 -z-10 shellac-glow" aria-hidden="true" />

      <motion.div
        style={{ y: sketchY }}
        className="absolute right-[6%] sm:right-[10%] top-[10%] bottom-[6%] w-[28%] sm:w-[22%] md:w-[18%] max-w-[260px] text-ebony/60"
        aria-hidden="true"
      >
        <ScrollSketch className="w-full h-full" />
      </motion.div>

      <motion.div
        className="relative h-full flex flex-col justify-end pb-24 sm:pb-32 px-5 sm:px-8"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] uppercase tracking-widest2 text-shellac mb-7"
          >
            {site.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light text-[36px] leading-[1.05] sm:text-[56px] md:text-[78px] lg:text-[92px] tracking-tight text-ink max-w-[16ch]"
          >
            {site.hero.headlineLead}<br />
            <em className="not-italic text-shellac italic font-light">{site.hero.headlineEm}</em>{' '}
            {site.hero.headlineTail}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 sm:mt-9 max-w-xl text-[15px] sm:text-[17px] leading-[1.7] text-ebony/85"
          >
            {site.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              href="/instrumente"
              className="group inline-flex items-center gap-3 border-b border-ink/40 pb-1 text-[12px] uppercase tracking-widest2 hover:border-shellac hover:text-shellac transition-colors"
            >
              Instrumente ansehen
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
            </Link>
            <Link
              href="/kontakt"
              className="text-[12px] uppercase tracking-widest2 text-ash hover:text-ink transition-colors"
            >
              Termin vereinbaren
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#nach-hero"
        aria-label="Weiter scrollen"
        className="absolute left-1/2 -translate-x-1/2 bottom-6 sm:bottom-9 flex flex-col items-center text-ash"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2 mb-3 hidden sm:inline">Scroll</span>
        <span className="block w-px h-12 bg-current animate-slowDrop" />
      </a>
    </section>
  );
}
