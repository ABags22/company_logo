import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rina Putri",
      role: "Owner UMKM Fashion",
      feedback:
        "Layanan desain logonya luar biasa! Logo bisnis saya terlihat profesional dan membuat brand semakin menonjol.",
      image: "https://i.pravatar.cc/150?img=47",
    },
    {
      name: "Andi Wijaya",
      role: "Founder Startup Tech",
      feedback:
        "Website yang dibuat sangat responsif, cepat, dan sesuai kebutuhan startup kami. Timnya komunikatif dan profesional.",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Dewi Lestari",
      role: "Creative Entrepreneur",
      feedback:
        "Brand identity yang dibuat benar-benar membantu bisnis saya terlihat lebih konsisten dan berkelas. Highly recommended!",
      image: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return (
    <section id="testimonials" className="relative bg-zinc-50 dark:bg-zinc-950 py-20">
      {/* Background dekoratif */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full blur-3xl opacity-60 bg-gradient-to-br from-indigo-300 via-pink-300 to-yellow-300 dark:from-indigo-600/40 dark:via-pink-600/30 dark:to-yellow-600/20" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Apa Kata Klien Kami
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Beberapa testimoni dari klien yang telah mempercayakan brand mereka kepada kami.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-16 w-16 rounded-full object-cover mb-4"
                />
                <p className="text-sm text-zinc-600 dark:text-zinc-400 italic">
                  “{t.feedback}”
                </p>
                <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
                  {t.name}
                </h3>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {t.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
