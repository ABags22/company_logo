import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-white dark:bg-zinc-950 py-20">
      {/* Background dekoratif */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl opacity-60 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-indigo-600/40 dark:via-purple-600/30 dark:to-pink-600/20" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }} className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">Hubungi Kami</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-zinc-600 dark:text-zinc-300">Punya pertanyaan atau ingin berdiskusi tentang project Anda? Silakan hubungi kami melalui form atau kontak di bawah ini.</p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Kontak Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }} className="space-y-6">
            <div className="flex items-center space-x-4">
              <Mail className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="text-zinc-700 dark:text-zinc-300">emailanda@email.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="text-zinc-700 dark:text-zinc-300">+62 812-3456-7890</span>
            </div>
            <div className="flex items-center space-x-4">
              <MapPin className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="text-zinc-700 dark:text-zinc-300">Jakarta, Indonesia</span>
            </div>
          </motion.div>

          {/* Form Kontak */}
          <motion.form initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} viewport={{ once: true }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Nama</label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                placeholder="Masukkan nama Anda"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
              <input
                type="email"
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                placeholder="Masukkan email Anda"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Pesan</label>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                placeholder="Tulis pesan Anda di sini..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
            >
              Kirim Pesan
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
