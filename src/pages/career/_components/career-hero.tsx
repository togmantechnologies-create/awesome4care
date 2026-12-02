import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import EnrolButton from "./enrol-button.tsx";
import { AUDIENCES, CAREER_IMAGES } from "../_lib/content.ts";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CareerHero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#0F172A]">
      <motion.img
        src={CAREER_IMAGES.hero}
        alt="Diverse healthcare professionals and trainees in a modern clinical environment"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Blue brand overlay keeps text readable over the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0B3A6B]/80 to-[#005EB8]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 mb-6 text-[#7DD3FC] text-xs font-bold tracking-[0.3em]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
            CAREER
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] text-balance mb-6"
          >
            YOUR FUTURE IN HEALTHCARE <span className="text-[#38BDF8]">STARTS HERE!</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-white/90 leading-relaxed mb-4"
          >
            Take the first step towards a rewarding career in the UK healthcare sector with Awesome4Care Ltd.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-white/70 leading-relaxed mb-8"
          >
            Are you a school leaver, graduate, career changer or aspiring healthcare professional looking to build a meaningful career in healthcare?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <EnrolButton />
          </motion.div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap gap-x-5 gap-y-2 pt-8"
          >
            {AUDIENCES.map((a) => (
              <li key={a} className="flex items-center gap-1.5 text-sm text-white/75">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                {a}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
