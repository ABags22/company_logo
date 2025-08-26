import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Sparkles } from "lucide-react";

// Hero section khusus untuk jasa Logo Design
// - Tailwind CSS
// - Framer Motion untuk animasi halus
// - Desain minimal, modern, dan siap dipakai
// Catatan: Ganti teks & link CTA sesuai kebutuhanmu

const logos = [
  { name: "Roost", letters: "R" },
  { name: "Pisang", letters: "P" },
  { name: "Senergy", letters: "S" },
  { name: "GoodWays", letters: "G" },
];

const featureBadges = ["Custom Strategy", "Scalable Vector", "Brand Guidelines", "Fast Turnaround"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-zinc-950">
      {/* Background dekoratif */}

      <div className="pointer-events-none absolute inset-0">
        {/* pojok kanan atas */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl opacity-60 bg-gradient-to-br from-indigo-300 via-fuchsia-300 to-rose-300 dark:from-indigo-600/40 dark:via-fuchsia-600/30 dark:to-rose-600/20" />

        <svg aria-hidden className="absolute inset-x-0 -top-10 w-full opacity-[0.06] dark:opacity-[0.09]" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="1200" height="200" fill="url(#grid)" className="text-zinc-800 dark:text-zinc-200" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Kiri: Headline & CTA */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="order-2 lg:order-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
              <Sparkles className="h-4 w-4" />
              Logo Design Spesialis Brand UMKM & Startup
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Bangun Identitas <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-rose-600 bg-clip-text text-transparent">Brand</span> yang Berkesan
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              Saya merancang logo yang <span className="font-semibold">unik, scalable</span>, dan mudah diingat—disertai paket brand kit agar visual bisnismu konsisten di semua media.
            </p>

            {/* Badge fitur */}
            <ul className="mt-6 flex flex-wrap items-center gap-2">
              {featureBadges.map((b) => (
                <li key={b} className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                  {b}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 dark:focus:ring-offset-zinc-950 bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-rose-600"
              >
                Lihat Portofolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              >
                Diskusi Cepat
                <Play className="ml-2 h-4 w-4" />
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Dipercaya oleh</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-zinc-700 dark:text-zinc-300">
                {logos.map((l) => (
                  <div key={l.name} className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100 font-bold dark:bg-zinc-800">{l.letters}</div>
                    <span className="whitespace-nowrap">{l.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Kanan: Mockup kartu/logo */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-lg">
              {/* Kartu utama */}
              <div className="relative rounded-3xl border border-zinc-200 bg-gradient-to-b from-white to-zinc-50 p-6 shadow-2xl dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                      {/* Placeholder logo: monogram */}
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 5h8a6 6 0 110 12H9" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M9 9v10" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white">Brand Monogram</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Vector • Clean • Timeless</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Preview panel */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mx-auto grid max-w-sm grid-cols-3 gap-4">
                    {/* Tile 1 */}
                    <div className="col-span-2 flex aspect-[3/2] items-center justify-center rounded-xl bg-zinc-50 dark:bg-zinc-800">
                      <svg viewBox="0 0 200 120" className="h-20" aria-hidden>
                        <defs>
                          <linearGradient id="lg" x1="0" x2="1">
                            <stop offset="0%" stopColor="#4f46e5" />
                            <stop offset="50%" stopColor="#a21caf" />
                            <stop offset="100%" stopColor="#e11d48" />
                          </linearGradient>
                        </defs>
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="42" fontWeight="700" fill="url(#lg)">
                          EE
                        </text>
                      </svg>
                    </div>
                    {/* Tile 2 */}
                    <div className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-zinc-200 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">Alt Mark</div>
                    {/* Tile 3 */}
                    <div className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-zinc-200 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">Icon</div>
                    {/* Tile 4 */}
                    <div className="col-span-2 flex aspect-[3/2] items-center justify-center rounded-xl border border-dashed border-zinc-200 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">Brand Pattern</div>
                  </div>
                </div>

                {/* Info bar */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                    <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    Tersedia untuk proyek baru
                  </div>
                  <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-zinc-900 transition hover:opacity-80 dark:text-white">
                    Mulai Brief <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 16, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
                className="absolute -right-6 -bottom-10 hidden w-40 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xl sm:block dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="text-xs font-semibold text-zinc-900 dark:text-white">Brand Kit</p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Logo usage, colors, type scale, clear space, mockups.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.35 }}
                className="absolute -left-6 -top-8 hidden w-36 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xl sm:block dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="text-xs font-semibold text-zinc-900 dark:text-white">Vector Ready</p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Ai • SVG • PDF • PNG</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Divider wave */}
    </section>
  );
}
