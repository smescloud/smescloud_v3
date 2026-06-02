"use client";

import Link from "next/link";
import FeaturesSection from "../components/FeaturesSection";
import Script from "next/script";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function HomePage() {
  return (
    <>
      {/* dotlottie web component loader */}
      <Script
        src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js"
        type="module"
        strategy="afterInteractive"
      />
      {/* Hero Section (VSHN-like) */}
      <section aria-label="Hero" className="relative overflow-hidden bg-white">
        <div className="container pt-24 md:pt-28 pb-16 md:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: copy */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
                <span className="block md:whitespace-nowrap">Launch-Ready Cloud for</span>
                <span
                  className="block mt-2 text-cyan-700 whitespace-nowrap"
                  style={{ minHeight: "1.4em" }}
                >
                  <TypingWords
                    words={[
                      "Small Businesses",
                      "SaaS Builders",
                      "Startups",
                      "Developers",
                    ]}
                  />
                </span>
                <span className="block mt-2 md:whitespace-nowrap">Who Builds for the Future</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6 max-w-2xl">
                SMESCloud gives you ready-to-use, production-grade, Launch Ready environments for SaaS apps, business applications, and custom digital products—without complexity with predictable pricing.
                </p>

              {/* Chips */}
              <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-w-3xl">
                <span className="chip chip--brand w-full justify-center text-center"><span className="chip__dot" /> Launch Faster</span>
                <span className="chip chip--brand w-full justify-center text-center"><span className="chip__dot" /> Scale Faster</span>
                <span className="chip chip--brand w-full justify-center text-center"><span className="chip__dot" /> Deploy Faster</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <motion.div whileHover={{ y: -2, scale: 1.03, boxShadow: "0 10px 24px rgba(220,38,38,0.25)" }} whileTap={{ scale: 0.97 }}>
                  <Link href="#who" className="btn btn--brand">Show me How</Link>
                </motion.div>
                <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/contact" className="btn btn--brand-outline">Contact Us</Link>
                </motion.div>
              </div>

              {/* Trusted by (text placeholders) */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                <span className="font-medium text-gray-600">Trusted by</span>
                <span>Small and Medium Enterprises</span>
                <span className="h-1 w-1 rounded-full bg-gray-300" aria-hidden />
                <span>SaaS Founders</span>
                <span className="h-1 w-1 rounded-full bg-gray-300" aria-hidden />
                <span>Agencies</span>
              </div>
            </motion.div>

            {/* Right: Lottie animation (dotlottie-wc) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="relative mx-auto w-full max-w-[640px] aspect-[4/3]">
                <dotlottie-wc
                  src="https://lottie.host/407eef6f-16b3-4125-aaa4-4c1853f72b3c/X4Ug6i7ZT7.lottie"
                  autoplay
                  loop
                  style={{ width: "100%", height: "100%" } as any}
                />
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Services Section */}
      <section className="services" id="who">
        <div className="container">
          <div className="services__header">
            <h2 className="services__title">Who are you ??</h2>
            <p className="services__subtitle">Tailored cloud solutions for every business need</p>
          </div>
          <div className="service-tiles">
            <Link href="/services" className="service-tile service-tile--startup">
              <div className="service-tile__image service-tile__image--startup" />
              <div className="service-tile__body">
                <div className="service-tile__content">
                  <h3 className="service-tile__title">For Startups &amp; Developers</h3>
                  <p className="service-tile__description">
                    Deploy apps in minutes, GitOps ready, no infra expertise needed.
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/solutions" className="service-tile service-tile--business">
              <div className="service-tile__image service-tile__image--business" />
              <div className="service-tile__body">
                <div className="service-tile__content">
                  <h3 className="service-tile__title">For Businesses</h3>
                  <p className="service-tile__description">Reliable, Scalable, Modern and Managed solutions for growing businesses</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// Typing animation for hero headline
function TypingWords({
  words,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseMs = 1000,
}: {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const longestWord = useMemo(
    () => words.reduce((longest, word) => (word.length > longest.length ? word : longest), ""),
    [words]
  );

  useEffect(() => {
    const current = words[index % words.length] ?? "";
    const isComplete = !deleting && text === current;
    const isCleared = deleting && text === "";

    let timeout = typingSpeed;

    if (isComplete) {
      timeout = pauseMs;
    } else if (isCleared) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      timeout = typingSpeed;
    } else if (deleting) {
      timeout = deletingSpeed;
    }

    const t = setTimeout(() => {
      if (isComplete) {
        setDeleting(true);
      } else if (deleting) {
        setText((prev) => prev.slice(0, -1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, timeout);

    return () => clearTimeout(t);
  }, [text, deleting, index, words, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span
      className="relative inline-block align-middle"
      style={{ minWidth: `${longestWord.length}ch` }}
    >
      <span aria-hidden className="invisible block">{longestWord}</span>
      <span className="absolute inset-0 inline-flex items-baseline">
        <span className="whitespace-pre">{text}</span>
        <span
          aria-hidden
          className="ml-1 inline-block w-[1px] h-[1em] bg-red-700 animate-pulse"
        />
      </span>
    </span>
  );
}
