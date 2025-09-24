"use client";
import { useRef } from "react";
import { getDict } from "@/i18n/dictionaries";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Home() {
  const params = useParams<{ locale: "fr" | "en" }>();
  const locale = (params?.locale as "fr" | "en") ?? "fr";
  const t = getDict(locale);
  const viewport = { once: true, margin: "-100px 0px -100px 0px" } as const;
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <main key={locale} className="container mx-auto max-w-6xl px-4">
      <section className="pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-semibold tracking-tight"
            >
              {t.hero.h1}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 text-white/80 text-lg"
            >
              {t.hero.sub}
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center rounded-full bg-white text-black px-5 py-3 text-sm font-medium hover:bg-white/90"
              >
                {t.hero.ctaPrimary}
              </Link>
              <a
                href="#offers"
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/10"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="aspect-video rounded-2xl bg-gradient-to-br from-fuchsia-500/30 via-cyan-500/30 to-violet-500/30 border border-white/10 shadow-2xl shadow-fuchsia-500/10"
            />
            <div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-tr from-fuchsia-600/20 via-purple-600/10 to-cyan-600/20 rounded-full" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(65%_60%_at_50%_0%,black,transparent_70%)] bg-[radial-gradient(60%_80%_at_20%_0%,rgba(168,85,247,.12),transparent_60%),radial-gradient(50%_60%_at_80%_0%,rgba(34,211,238,.12),transparent_60%)]" />
        <h2 className="text-xl md:text-2xl font-semibold mb-8">
          {t.problem.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <ul className="space-y-4">
            {t.problem.bullets.map((b, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                viewport={viewport}
                className="group rounded-2xl border border-white/10 bg-white/5/60 backdrop-blur px-4 py-4 flex items-start gap-3 hover:bg-white/10"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-rose-300/20 bg-rose-500/10 text-rose-200/90 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 17a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm.75-10.5a.75.75 0 1 0-1.5 0v8a.75.75 0 0 0 1.5 0v-8Z" />
                  </svg>
                </span>
                <p className="text-white/85 leading-relaxed">{b}</p>
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            viewport={viewport}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-xl"
          >
            <div className="pointer-events-none absolute -inset-1 rounded-[inherit] bg-[conic-gradient(from_120deg_at_50%_50%,rgba(168,85,247,.25),rgba(34,211,238,.25),transparent_60%)] opacity-30" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400/80" />
                <span>Insight</span>
              </div>
              <p className="mt-4 text-lg md:text-xl leading-relaxed text-white/90">
                {t.problem.conclusion}
              </p>
              <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <p className="mt-4 text-sm text-white/60">
                {locale === "fr"
                  ? "Nous identifions les blocages qui freinent vos performances et construisons du contenu qui arrête le scroll."
                  : "We pinpoint what’s holding performance back and craft content that stops the scroll."}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(65%_60%_at_50%_0%,black,transparent_70%)] bg-[radial-gradient(60%_80%_at_80%_0%,rgba(34,211,238,.12),transparent_60%),radial-gradient(50%_60%_at_20%_0%,rgba(168,85,247,.12),transparent_60%)]" />
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
            {locale === "fr"
              ? "IA + expertise humaine"
              : "AI + human expertise"}
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {t.solution.title}
        </h2>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4 text-white/85 leading-relaxed">
            {t.solution.body.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                viewport={viewport}
              >
                {p}
              </motion.p>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
            {t.solution.gains.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                viewport={viewport}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm flex items-start gap-3 hover:bg-white/10"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-500/10 text-emerald-200/90">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M9.53 16.28 5.75 12.5l1.06-1.06 2.72 2.72 7.66-7.66 1.06 1.06-8.72 8.72z" />
                  </svg>
                </span>
                <span className="text-white/85">{g}</span>
              </motion.div>
            ))}
            <div className="pt-2">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90"
              >
                {t.solution.microCta}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M13.5 5.5 20 12l-6.5 6.5-1.06-1.06L16.88 12l-4.44-4.44 1.06-1.06ZM4 11.25h13v1.5H4v-1.5Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <h2 id="offers" className="text-xl md:text-2xl font-semibold mb-8">
          {t.pricing.title}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {t.pricing.plans.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.badge && (
                  <span className="text-xs px-2 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/30">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="text-3xl mt-3">{p.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href={`/${locale}/contact?plan=${encodeURIComponent(p.name)}`}
                  className="inline-flex w-full items-center justify-center rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90"
                >
                  {t.pricing.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-white/60">
          {t.pricing.note}
        </p>
      </section>

      <section className="py-14 md:py-20 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(65%_60%_at_50%_0%,black,transparent_75%)] bg-[radial-gradient(60%_80%_at_10%_0%,rgba(168,85,247,.10),transparent_60%),radial-gradient(60%_80%_at_90%_0%,rgba(34,211,238,.10),transparent_60%)]" />
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-semibold">
            {locale === "fr" ? "Témoignages" : "Testimonials"}
          </h2>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() =>
                scrollerRef.current?.scrollBy({
                  left: -420,
                  behavior: "smooth",
                })
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden
              >
                <path d="M10.56 12 16 17.44 14.94 18.5 8.44 12l6.5-6.5L16 6.56 10.56 12Z" />
              </svg>
            </button>
            <button
              onClick={() =>
                scrollerRef.current?.scrollBy({ left: 420, behavior: "smooth" })
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden
              >
                <path d="M13.44 12 8 6.56 9.06 5.5 15.56 12l-6.5 6.5L8 17.44 13.44 12Z" />
              </svg>
            </button>
          </div>
        </div>
        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {t.proof.quotes.map((q, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              viewport={viewport}
              className="snap-start shrink-0 w-[320px] md:w-[420px] rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[0, 1, 2, 3, 4].map((s) => (
                  <svg
                    key={s}
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27Z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/90 leading-relaxed">“{q.text}”</p>
              <figcaption className="mt-3 text-sm text-white/70">
                — {q.author}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(65%_60%_at_50%_0%,black,transparent_75%)] bg-[radial-gradient(60%_80%_at_20%_0%,rgba(16,185,129,.10),transparent_60%),radial-gradient(60%_80%_at_80%_0%,rgba(59,130,246,.10),transparent_60%)]" />
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            {locale === "fr" ? "Rassurance" : "Peace of mind"}
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.guarantee.items.slice(0, 4).map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              viewport={viewport}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 flex items-start gap-3 hover:bg-white/10"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-300/20">
                {i === 0 && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 2 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-4Zm0 2.18L18 6.5v5.5c0 3.87-3.13 6.39-6 7.88-2.87-1.49-6-4.01-6-7.88V6.5l6-2.32Zm0 5.32 3.54 3.54-1.06 1.06L12 11.06l-2.47 2.47-1.06-1.06L12 9.5Z" />
                  </svg>
                )}
                {i === 1 && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M17 8V7a5 5 0 0 0-10 0v1H5v12h14V8h-2Zm-8 0V7a3 3 0 1 1 6 0v1H9Zm0 4h6v6H9v-6Z" />
                  </svg>
                )}
                {i === 2 && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 22a10 10 0 1 1 10-10 10.01 10.01 0 0 1-10 10Zm0-18.5A8.5 8.5 0 1 0 20.5 12 8.51 8.51 0 0 0 12 3.5Zm.75 4.75v3.69l3.1 1.82-.75 1.23-3.85-2.26V8.25h1.5Z" />
                  </svg>
                )}
                {i === 3 && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 2a10 10 0 1 1-7.07 2.93L3 3v6h6L7.08 6.08A8 8 0 1 0 12 4V2Z" />
                  </svg>
                )}
              </span>
              <div className="text-white/85">
                <p className="leading-relaxed">
                  {g.replace(/^[^A-Za-z0-9À-ÿ]+\s*/, "")}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/10"
          >
            {t.guarantee.cta}
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent_75%)] bg-[radial-gradient(60%_80%_at_15%_0%,rgba(139,92,246,.12),transparent_60%),radial-gradient(50%_60%_at_85%_0%,rgba(6,182,212,.12),transparent_60%)]" />
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
            {locale === "fr"
              ? "UGC IA, format créateur"
              : "AI UGC, creator format"}
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400/80" />
            {locale === "fr"
              ? "Parfait pour l’A/B testing"
              : "Perfect for A/B testing"}
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {t.ugc.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="text-white/85">
            <div className="space-y-4">
              {t.ugc.body.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  viewport={viewport}
                  className="leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.ugc.benefits.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  viewport={viewport}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm flex items-start gap-3 hover:bg-white/10"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-fuchsia-300/20 bg-fuchsia-500/10 text-fuchsia-200/90">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M12 6.75a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0V7.5a.75.75 0 0 1 .75-.75Zm0 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                    </svg>
                  </span>
                  <span className="text-white/85">{b}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                locale === "fr" ? "Hooks" : "Hooks",
                locale === "fr" ? "Angles" : "Angles",
                locale === "fr" ? "Langues" : "Languages",
                locale === "fr" ? "Formats" : "Formats",
              ].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="pt-4">
              <Link
                href={`/${locale}/contact?type=ugc`}
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90"
              >
                {t.ugc.cta}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M13.5 5.5 20 12l-6.5 6.5-1.06-1.06L16.88 12l-4.44-4.44 1.06-1.06ZM4 11.25h13v1.5H4v-1.5Z" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[200px] md:max-w-[280px]">
            <div className="absolute -inset-6 -z-10 blur-3xl bg-[conic-gradient(from_140deg_at_50%_50%,rgba(139,92,246,.25),rgba(6,182,212,.25),transparent_60%)] opacity-40" />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={viewport}
              className="relative aspect-[9/19] rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-2 shadow-2xl"
            >
              <div
                className="relative h-full w-full rounded-[1.6rem] border border-white/10 bg-black/60 overflow-hidden"
                aria-label={
                  locale === "fr"
                    ? "Aperçu UGC dans un téléphone"
                    : "UGC preview in a phone"
                }
              >
                {t.ugc.videoUrl ? (
                  t.ugc.videoUrl.includes("youtube.com") ||
                  t.ugc.videoUrl.includes("youtu.be") ? (
                    <iframe
                      src={t.ugc.videoUrl.replace("watch?v=", "embed/")}
                      title={locale === "fr" ? "Vidéo UGC" : "UGC video"}
                      className="absolute inset-0 h-full w-full z-10"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <video
                      src={t.ugc.videoUrl}
                      className="absolute inset-0 h-full w-full object-cover z-10"
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  )
                ) : null}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-2 h-1.5 w-20 rounded-full bg-white/20" />
                <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(139,92,246,.15),transparent_40%),radial-gradient(120%_80%_at_100%_0%,rgba(6,182,212,.15),transparent_40%)]" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 text-xs text-white/80">
                    <span className="h-4 w-4 rounded-full bg-white/20 inline-flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M8.25 12a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Z" />
                      </svg>
                    </span>
                    {locale === "fr" ? "Avis client" : "Customer review"}
                  </div>
                  <div className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/15 px-2 py-1 text-xs">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7L8 5Z" />
                    </svg>
                    <span>00:12</span>
                  </div>
                </div>
                {/* video controls only; image upload removed */}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {t.faq.title}
        </h2>
        <div className="space-y-4">
          {t.faq.items.map((f, i) => (
            <details
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-white/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-24 relative">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(65%_60%_at_50%_0%,black,transparent_75%)] bg-[radial-gradient(60%_80%_at_20%_0%,rgba(139,92,246,.12),transparent_60%),radial-gradient(60%_80%_at_80%_0%,rgba(34,211,238,.12),transparent_60%)]" />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 md:p-10">
          <div className="pointer-events-none absolute -inset-1 rounded-[inherit] bg-[conic-gradient(from_140deg_at_50%_50%,rgba(139,92,246,.25),rgba(6,182,212,.25),transparent_60%)] opacity-30" />
          <div className="relative grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                {locale === "fr"
                  ? "Prêt à accélérer votre croissance avec des vidéos qui performent ?"
                  : "Ready to accelerate growth with videos that perform?"}
              </h3>
              <p className="mt-3 text-white/80">
                {locale === "fr"
                  ? "Voici ce que vous obtenez avec notre accompagnement :"
                  : "Here’s what you get with our partnership:"}
              </p>
              <ul className="mt-5 grid sm:grid-cols-1 gap-3">
                {t.summary.bullets.slice(0, 4).map((b, i) => (
                  <li
                    key={i}
                    className="inline-flex items-center gap-2 text-white/85"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 border border-white/15 text-cyan-200">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M9.53 16.28 5.75 12.5l1.06-1.06 2.72 2.72 7.66-7.66 1.06 1.06-8.72 8.72z" />
                      </svg>
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:justify-self-end text-center">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-medium hover:bg-white/90"
              >
                {t.summary.cta}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M13.5 5.5 20 12l-6.5 6.5-1.06-1.06L16.88 12l-4.44-4.44 1.06-1.06ZM4 11.25h13v1.5H4v-1.5Z" />
                </svg>
              </Link>
              <p className="mt-3 text-xs text-white/60">
                {locale === "fr"
                  ? "Réponse sous 24h. Sans engagement."
                  : "Reply within 24h. No commitment."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
