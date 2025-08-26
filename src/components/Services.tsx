import { motion } from "framer-motion";
import { PenTool, Globe, Layers } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <PenTool className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Logo Design",
      desc: "Membuat logo unik, timeless, dan relevan dengan identitas brand Anda untuk membangun kesan pertama yang kuat.",
    },
    {
      icon: <Globe className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Website Design",
      desc: "Merancang website modern dan responsif dengan fokus pada pengalaman pengguna serta branding yang konsisten.",
    },
    {
      icon: <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Brand Identity",
      desc: "Menyusun elemen visual seperti palet warna, tipografi, dan guideline brand agar bisnis terlihat profesional.",
    },
  ];

  return (
    <section id="services" className="relative bg-zinc-50 dark:bg-zinc-950 py-20">
      {/* Background dekoratif */}

      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">Layanan Kami</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Kami menyediakan layanan desain logo dan website yang dirancang untuk membantu brand Anda tampil profesional, konsisten, dan berkesan.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30">{s.icon}</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
