"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
// import { linear } from "@popmotion/easing"; // Optional if you prefer function easing [1]

const container: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.12,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const Hero = () => {
  return (
    <section className='relative overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-gray-900'>
      {/* Animated gradient background accents */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.35, scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" as const }}
        className='pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl'
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(99,102,241,0.45) 0%, rgba(99,102,241,0) 70%)",
        }}
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.28, scale: 1.05 }}
        transition={{ duration: 2.8, ease: "easeOut" as const, delay: 0.2 }}
        className='pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl'
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.45) 0%, rgba(168,85,247,0) 70%)",
        }}
      />

      {/* Content */}
      <div className='relative mx-auto max-w-5xl px-6 py-20 md:py-28 text-center'>
        <motion.div variants={container} initial='hidden' animate='show'>
          {/* Badge */}
          <motion.div
            variants={item}
            className='mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-gray-800 dark:text-gray-200'
          >
            <span className='inline-block h-2 w-2 rounded-full bg-indigo-500' />
            UPSC Mains Essay Practice
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={item}
            className='text-4xl font-extrabold tracking-tight md:text-6xl text-black dark:text-white'
          >
            MedhāWrite<sup>©</sup>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={item}
            className='mx-auto mt-4 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-300 md:text-lg'
          >
            Practice essays with strict word limits, automatic fact‑checks for
            numbers and claims, and smart placement tips for sentences, quotes,
            and data to score higher in UPSC Mains.
          </motion.p>

          {/* Type pulse line — move keyframes here, not inside Variants */}
          <motion.div
            variants={item}
            className='mx-auto mt-4 max-w-2xl text-sm text-gray-500 dark:text-gray-400'
          >
            <motion.span
              initial={{ opacity: 0.7 }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut" as const, // or: ease: linear
              }}
              className='inline-block'
            >
              Fact‑checked. Structured. Exam‑ready.
            </motion.span>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={item}
            className='mx-auto mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row'
          >
            <Link
              href='#start'
              className='group inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-white shadow-lg ring-1 ring-indigo-500/30 transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
            >
              Start Writing
              <svg
                className='ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5'
                viewBox='0 0 20 20'
                fill='currentColor'
                aria-hidden='true'
              >
                <path
                  fillRule='evenodd'
                  d='M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z'
                  clipRule='evenodd'
                />
              </svg>
            </Link>
            <Link
              href='#demo'
              className='inline-flex items-center justify-center rounded-lg border border-black/10 bg-white px-6 py-3 text-gray-900 transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700'
            >
              Watch Demo
            </Link>
          </motion.div>

          {/* Feature bullets */}
          <motion.ul
            variants={item}
            className='mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 text-left text-sm text-gray-600 dark:text-gray-300 sm:grid-cols-3'
          >
            <li className='flex items-start gap-2'>
              <span className='mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500' />
              Word‑limit visual feedback for intro, body, conclusion.
            </li>
            <li className='flex items-start gap-2'>
              <span className='mt-1 inline-block h-2 w-2 rounded-full bg-sky-500' />
              Auto‑extract numbers and live fact‑check with citations.
            </li>
            <li className='flex items-start gap-2'>
              <span className='mt-1 inline-block h-2 w-2 rounded-full bg-violet-500' />
              Placement tips for quotes, stats, and structure.
            </li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
