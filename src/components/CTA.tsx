import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative bg-indigo-600 dark:bg-indigo-700 py-20">
      {/* Background dekoratif */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl opacity-30 bg-indigo-400 dark:bg-indigo-900" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }} className="text-3xl font-bold text-white sm:text-4xl">
          Siap Membangun Brand Anda?
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} viewport={{ once: true }} className="mt-4 text-lg text-indigo-100">
          Hubungi kami sekarang dan mulailah perjalanan brand yang profesional dan berkesan.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} viewport={{ once: true }} className="mt-8 flex justify-center">
          <a href="#contact" className="rounded-xl bg-white px-8 py-3 text-lg font-semibold text-indigo-600 shadow-lg hover:bg-indigo-50 transition">
            Hubungi Sekarang
          </a>
        </motion.div>
      </div>
    </section>
  );
}
