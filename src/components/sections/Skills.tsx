"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillGroups, type SkillCategory } from "@/data/skills";

const LEVEL_COLOR: Record<string, string> = {
  Expert: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Advanced: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  Intermediate: "bg-slate-500/20 text-slate-300 border-slate-500/30",
};

const CATEGORY_COLOR: Record<SkillCategory, string> = {
  Frontend: "text-indigo-400",
  Backend: "text-violet-400",
  DevOps: "text-emerald-400",
  Tools: "text-amber-400",
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding">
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
            Tech Stack
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            기술 스택
          </h2>
        </motion.div>

        {/* 카테고리 그리드 */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="card p-6 hover:border-white/10 transition-colors"
            >
              {/* 카테고리 레이블 */}
              <h3
                className={`font-mono text-xs tracking-widest uppercase mb-4 ${CATEGORY_COLOR[group.category]}`}
              >
                {group.category}
              </h3>

              {/* 기술 뱃지 */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border ${LEVEL_COLOR[skill.level]}`}
                  >
                    {skill.name}
                    <span className="text-[10px] opacity-60 font-mono">
                      {skill.level}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 레전드 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-6 mt-8"
        >
          {Object.entries(LEVEL_COLOR).map(([level, cls]) => (
            <div key={level} className="flex items-center gap-2">
              <span className={`inline-block px-2 py-0.5 rounded text-xs border ${cls}`}>
                {level}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
