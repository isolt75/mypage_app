"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

const TITLES = ["Frontend Developer", "React Specialist", "Fullstack Engineer", "UI/UX Builder"];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = TITLES[titleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    } else {
      const speed = isDeleting ? 50 : 90;
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 배경 그라디언트 오브 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/8 blur-[100px]" />
      </div>

      {/* 그리드 배경 */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* 서브 레이블 */}
          <p className="font-mono text-xs tracking-[0.3em] text-indigo-400 mb-6 uppercase">
            Available for hire
          </p>

          {/* 이름 */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-none">
            Kim{" "}
            <span className="gradient-text">Junho</span>
          </h1>

          {/* 타이핑 직함 */}
          <div className="h-12 md:h-14 flex items-center justify-center mb-8">
            <h2 className="text-xl md:text-3xl font-light text-gray-300 font-mono">
              {displayText}
              <span className="inline-block w-0.5 h-6 md:h-8 bg-indigo-400 ml-1 animate-pulse align-middle" />
            </h2>
          </div>

          {/* 소개 */}
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            사용자 경험을 최우선으로 생각하는 풀스택 프론트엔드 개발자.
            <br className="hidden md:block" />
            React · Next.js · TypeScript로 프로덕션 레벨의 제품을 만듭니다.
          </p>

          {/* CTA 버튼 */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("experience")}
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-[0_0_24px_rgba(99,102,241,0.4)]"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="px-8 py-3.5 border border-white/10 hover:border-indigo-500/50 text-gray-300 hover:text-white text-sm font-medium rounded-lg transition-all duration-200 hover:bg-indigo-500/10"
            >
              Contact Me
            </button>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3.5 text-gray-500 hover:text-gray-300 text-sm transition-colors"
            >
              <Download size={15} />
              Resume
            </a>
          </div>
        </motion.div>

        {/* 스크롤 인디케이터 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
        >
          <span className="text-xs tracking-widest font-mono">SCROLL</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
