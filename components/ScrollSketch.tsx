'use client';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Strichzeichnung einer Violine — Kontur (Schnecke → Hals → Korpus mit
 * Bügeln und Taille), Volute, Griffbrett, F-Löcher, Steg und Saitenhalter.
 * Die einzelnen Pfade zeichnen sich nacheinander auf.
 */
export default function ScrollSketch({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay: number, dur = 1.4) =>
    reduce
      ? { initial: false, animate: undefined }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { duration: dur, delay, ease: [0.22, 1, 0.36, 1] as const },
            opacity: { duration: 0.25, delay },
          },
        };
  const fade = (delay: number) =>
    reduce
      ? { initial: false, animate: undefined }
      : {
          initial: { opacity: 0, scale: 0.6 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <svg
      className={className}
      viewBox="0 0 240 720"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Kontur: Schnecke → Wirbelkasten → Hals → Korpus → zurück */}
      <motion.path
        d="
          M 120 24
          C 100 16, 78 22, 74 56
          C 70 88, 86 118, 104 124
          L 104 220
          L 110 228
          L 110 358
          C 78 362, 50 380, 32 410
          C 18 438, 28 472, 48 482
          L 56 490
          L 64 502
          C 70 510, 74 516, 74 524
          C 74 534, 70 540, 64 548
          L 56 560
          L 48 568
          C 28 580, 14 614, 14 648
          C 14 686, 46 712, 90 718
          C 102 720, 138 720, 150 718
          C 194 712, 226 686, 226 648
          C 226 614, 212 580, 192 568
          L 184 560
          L 176 548
          C 170 540, 166 534, 166 524
          C 166 516, 170 510, 176 502
          L 184 490
          L 192 482
          C 212 472, 222 438, 208 410
          C 190 380, 162 362, 130 358
          L 130 228
          L 136 220
          L 136 124
          C 154 118, 170 88, 166 56
          C 162 22, 140 16, 120 24
          Z
        "
        {...draw(0.05, 2.8)}
      />

      {/* Spirale in der Schnecke */}
      <motion.path
        d="
          M 116 52
          C 92 52, 78 72, 84 96
          C 90 116, 112 122, 124 110
          C 132 100, 132 86, 120 82
          C 108 78, 98 90, 104 100
          C 108 106, 116 102, 114 94
        "
        {...draw(2.0, 1.6)}
      />
      <motion.circle cx="113" cy="94" r="2.2" fill="currentColor" stroke="none" {...fade(3.2)} />

      {/* Griffbrett */}
      <motion.path d="M 110 358 L 110 580 L 130 580 L 130 358" {...draw(2.4, 1.3)} />

      {/* Steg */}
      <motion.path d="M 66 604 L 174 604" {...draw(3.0, 0.6)} />

      {/* F-Löcher */}
      <motion.path
        d="M 86 552 C 80 568, 84 584, 82 596 C 80 612, 74 624, 78 636"
        {...draw(3.1, 1.0)}
      />
      <motion.path
        d="M 154 552 C 160 568, 156 584, 158 596 C 160 612, 166 624, 162 636"
        {...draw(3.15, 1.0)}
      />
      <motion.circle cx="86"  cy="552" r="2.6" fill="currentColor" stroke="none" {...fade(3.7)} />
      <motion.circle cx="78"  cy="636" r="2.6" fill="currentColor" stroke="none" {...fade(3.85)} />
      <motion.circle cx="154" cy="552" r="2.6" fill="currentColor" stroke="none" {...fade(3.75)} />
      <motion.circle cx="162" cy="636" r="2.6" fill="currentColor" stroke="none" {...fade(3.9)} />
      <motion.path d="M 80 604 L 92 604"  {...draw(3.45, 0.3)} />
      <motion.path d="M 148 604 L 160 604" {...draw(3.5, 0.3)} />

      {/* Saitenhalter */}
      <motion.path
        d="M 110 616 L 112 666 Q 120 674, 128 666 L 130 616 Z"
        {...draw(3.6, 0.9)}
      />
    </svg>
  );
}
