"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import { personalProjects } from "@/lib/projects";
import { useLang } from "@/context/LanguageContext";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function PersonalProjectsSection() {
  const { lang } = useLang();
  const en = lang === "EN";

  return (
    <section
      id="juegos"
      className="px-6 md:px-12 lg:px-20 py-16 max-w-7xl mx-auto w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-[10px] font-mono text-(--accent) uppercase tracking-[0.2em] mb-2">
          Personal · Indie
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">
          {en ? "Games & tools" : "Juegos y herramientas"}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {personalProjects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex flex-col rounded-xl border border-(--border) overflow-hidden"
          >
            {p.image && (
              <div className="relative aspect-video bg-black">
                <Image
                  src={p.image}
                  alt={
                    en
                      ? `${p.title} gameplay screenshot`
                      : `Captura de ${p.title}`
                  }
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col flex-1 p-5">
              <p className="text-[10px] font-mono text-(--accent) uppercase tracking-[0.15em] mb-2">
                {en ? p.statusEN : p.status}
              </p>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-(--foreground)/50 leading-relaxed mt-2 flex-1">
                {en ? p.descEN : p.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-(--border) text-(--foreground)/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-5 text-xs">
                {p.play && (
                  <a
                    href={p.play}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-(--accent) text-black px-3.5 py-1.5 font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Play size={12} fill="currentColor" />
                    {en ? p.playLabelEN : p.playLabel}
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-(--foreground)/60 hover:text-(--accent) transition-colors"
                  >
                    <GitHubIcon />
                    {en ? "Source code" : "Código fuente"}
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
