import { motion } from "framer-motion";
import { Users, Target, Palette } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Kolaborasi Dekat",
      desc: "Kami bekerja sama langsung dengan klien untuk memahami visi, misi, dan keunikan brand mereka.",
    },
    {
      icon: <Target className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Fokus pada Brand",
      desc: "Setiap logo dirancang agar relevan, mudah diingat, dan memiliki dampak jangka panjang.",
    },
    {
      icon: <Palette className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Kreativitas + Strategi",
      desc: "Menggabungkan estetika modern dengan strategi branding yang matang untuk hasil optimal.",
    },
  ];

  return (
    <section id="about" className="relative bg-white dark:bg-zinc-950 py-20">
      {/* Background dekoratif */}

      <div className="pointer-events-none absolute inset-0">
        {/* pojok kanan atas */}
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl opacity-60 bg-gradient-to-br from-indigo-300 via-fuchsia-300 to-rose-300 dark:from-indigo-600/40 dark:via-fuchsia-600/30 dark:to-rose-600/20" />

        <svg aria-hidden className="absolute inset-x-0 -top-10 w-full opacity-[0.06] dark:opacity-[0.09]" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="1200" height="200" fill="url(#grid)" className="text-zinc-800 dark:text-zinc-200" />
        </svg>
      </div>
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">Tentang Kami</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Kami membantu UMKM dan startup membangun identitas brand yang kuat melalui desain logo yang unik, timeless, dan siap bersaing di pasar.
          </p>
        </motion.div>

        {/* Features */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30">{f.icon}</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave Divider */}
    </section>
  );
}
