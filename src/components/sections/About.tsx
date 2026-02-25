"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 6, suffix: "년+", label: "개발 경력" },
  { value: 40, suffix: "+", label: "완료 프로젝트" },
  { value: 15, suffix: "+", label: "보유 기술" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const step = Math.ceil(value / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, value);
      setCount(current);
      if (current >= value) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl font-bold text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* 섹션 레이블 */}
          <p className="font-mono text-xs tracking-[0.3em] text-indigo-400 uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">
            개발로 문제를 해결합니다
          </h2>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* 소개 텍스트 */}
            <div className="space-y-5">
              <p className="text-gray-400 leading-relaxed">
                6년간 스타트업과 에이전시를 거치며 다양한 규모의 프로덕트를 만들었습니다.
                단순히 동작하는 코드를 넘어, 유지보수하기 좋고 사용자가 만족하는
                인터페이스를 구현하는 것을 목표로 합니다.
              </p>
              <p className="text-gray-400 leading-relaxed">
                React와 Next.js를 주력으로 사용하며, 성능 최적화와 접근성에 관심이 많습니다.
                팀 내 기술적 의사결정에 적극적으로 기여하고, 주니어 개발자 멘토링 경험도
                있습니다.
              </p>

              {/* 소셜 링크 */}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors group"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="mailto:junho@example.com"
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors"
                >
                  <Mail size={18} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* 수치 카드 */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="card p-6 flex flex-col gap-1 hover:border-indigo-500/30 transition-colors"
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <span className="text-xs text-gray-500 mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
