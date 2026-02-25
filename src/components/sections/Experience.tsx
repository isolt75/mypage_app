"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/data/experience";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-indigo-400 uppercase mb-3">
            Career
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            경력 사항
          </h2>
        </motion.div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 수직 라인 */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-white/5 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-16"
              >
                {/* 타임라인 점 */}
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[var(--surface)] border border-indigo-500/40 flex items-center justify-center">
                  <Briefcase size={14} className="text-indigo-400" />
                </div>

                {/* 카드 */}
                <div className="card p-6 hover:border-indigo-500/20 transition-all duration-300 group">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-indigo-400 font-mono mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-gray-500 shrink-0 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="mt-2 w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
