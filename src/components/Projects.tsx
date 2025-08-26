import { motion } from "framer-motion";
import { useState } from "react";

import project1 from "../assets/cn.png";
import project2 from "../assets/logo1.png";
import project3 from "../assets/agt.png";
import project4 from "../assets/axe.png";
import project5 from "../assets/r.png";
import project6 from "../assets/3e.png";

const projectsData = [
  { id: 1, title: "Logo Pisang Coklat", category: "Logo", image: project1 },
  { id: 2, title: "Website GoodWays", category: "Website", image: project2 },
  { id: 3, title: "Brand Identity Cafe", category: "Branding", image: project3 },
  { id: 4, title: "Logo Startup Tech", category: "Logo", image: project4 },
  { id: 5, title: "Website Portfolio", category: "Website", image: project5 },
  { id: 6, title: "Brand Identity UMKM", category: "Branding", image: project6 },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = filter === "All" ? projectsData : projectsData.filter((p) => p.category === filter);

  const categories = ["All", "Logo", "Website", "Branding"];

  return (
    <section id="projects" className="relative bg-zinc-50 dark:bg-zinc-950 py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">Explore My Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed text-zinc-600 dark:text-zinc-300">Beberapa project yang pernah saya kerjakan, dari logo, website, hingga branding.</p>
        </motion.div>

        {/* Filter */}
        <div className="mt-8 flex justify-center flex-wrap gap-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                filter === c ? "bg-indigo-600 text-white border-indigo-600" : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700 hover:bg-indigo-100 dark:hover:bg-indigo-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              {/* Background berbeda untuk Logo */}
              <div
                className={`w-full h-64 flex items-center justify-center ${
                  project.category === "Logo"
                    ? "bg-zinc-900" // gelap biar logo putih kelihatan
                    : "bg-white dark:bg-zinc-900" // normal untuk selain logo
                }`}
              >
                <img src={project.image} alt={project.title} className="max-h-48 object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>

              {/* Overlay hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-4 rounded-2xl">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="text-sm text-indigo-200 mt-1">{project.category}</p>
                <a href="#contact" className="mt-4 inline-block rounded-full bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition">
                  Lihat Detail
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
