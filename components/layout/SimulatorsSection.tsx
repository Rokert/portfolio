"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { simulators } from "@/lib/projects";
import { useLang } from "@/context/LanguageContext";

export function SimulatorsSection() {
  const { lang } = useLang();
  const [playing, setPlaying] = useState<string | null>(null);
  const en = lang === "EN";

  return (
    <section id="simuladores" className="px-6 md:px-12 lg:px-20 py-16 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-[10px] font-mono text-(--accent) uppercase tracking-[0.2em] mb-2">
          VR · Medea Interactiva
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">
          {en ? "VR Simulators" : "Simuladores VR"}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {simulators.map((sim, i) => {
          const title = en ? sim.titleEN : sim.title;
          return (
            <motion.article
              key={sim.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-xl border border-(--border) overflow-hidden"
            >
              <div className="relative aspect-video bg-black">
                {playing === sim.id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${sim.youtubeId}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(sim.id)}
                    aria-label={en ? `Play ${title}` : `Reproducir ${title}`}
                    className="absolute inset-0 w-full h-full cursor-pointer"
                  >
                    <Image
                      src={`https://i.ytimg.com/vi/${sim.youtubeId}/hqdefault.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-(--accent) text-black group-hover:scale-110 transition-transform">
                        <Play size={18} fill="currentColor" />
                      </span>
                    </span>
                  </button>
                )}
              </div>

              <div className="p-4">
                <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                <p className="text-xs text-(--foreground)/40 leading-snug mt-1">
                  {en ? sim.descEN : sim.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {sim.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-(--border) text-(--foreground)/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
