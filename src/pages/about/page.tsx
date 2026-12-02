import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { HeartPulse, Target, Eye, CheckCircle, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

function FadeIn({ children, delay = 0, direction = "up", className = "" }: { children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right" | "none"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const dirMap = { up: { y: 40, x: 0 }, left: { y: 0, x: -40 }, right: { y: 0, x: 40 }, none: { y: 0, x: 0 } };
  return (
    <motion.div ref={ref} initial={{ opacity: 0, ...dirMap[direction] }} animate={inView ? { opacity: 1, y: 0, x: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }} className={className}>
      {children}
    </motion.div>
  );
}

const values = [
  { icon: HeartPulse, title: "Compassion", desc: "Every service we deliver is rooted in genuine compassion for the people we serve and the professionals we train." },
  { icon: CheckCircle, title: "Compliance", desc: "We uphold the highest standards of CQC alignment, DBS verification, and GDPR compliance across all operations." },
  { icon: Target, title: "Excellence", desc: "We strive for outstanding outcomes in every training cohort, care placement, and consulting engagement." },
  { icon: Eye, title: "Transparency", desc: "Clear communication, automated care logs, and open reporting keep families and providers fully informed." },
];

export default function AboutPage() {
  useSeo({
    title: "About Us",
    description: "Learn about Awesome4Care's mission to transform UK healthcare through compassionate companion care, accredited training, and expert consulting.",
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative py-24 bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0284C7]/15 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex items-center gap-2 mb-5">
            <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-[#0284C7] text-sm">About Us</span>
          </motion.div>
          <div className="max-w-3xl">
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }} className="text-4xl sm:text-5xl font-bold text-white text-balance mb-5">
              Empowering Care. <span className="text-[#0284C7]">Elevating Lives.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-white/70 leading-relaxed text-lg">
              Awesome4Care was founded with a singular mission: to transform the UK healthcare landscape by developing exceptional professionals, delivering compassionate companionship care, and providing strategic guidance to organisations striving for excellence.
            </motion.p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <FadeIn direction="left">
              <div className="bg-[#0F172A] border border-white/10 rounded-2xl p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-[#0D9488] flex items-center justify-center mb-5 shadow-lg">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
                <p className="text-white/60 leading-relaxed">
                  A UK healthcare ecosystem where every professional is equipped to deliver excellence, every vulnerable person receives dignified support, and every care organisation operates with full regulatory confidence — creating a system that is sustainable, compassionate, and globally admired.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-sm h-full">
                <div className="w-12 h-12 rounded-xl bg-[#0284C7] flex items-center justify-center mb-5 shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Our Mission</h2>
                <p className="text-[#64748B] leading-relaxed">
                  To alleviate systemic pressure on NHS trusts, local authorities, and private care providers by delivering accredited workforce development, dignified companion services, and expert regulatory guidance — making UK healthcare more resilient, more humane, and more effective for every person it serves.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Our Values</span>
            <h2 className="text-3xl font-bold text-[#0F172A]">What We Stand For</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <FadeIn key={v.title} delay={i * 0.1}>
                  <div className="text-center p-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-[#0284C7]" />
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-lg mb-2">{v.title}</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#005EB8] to-[#0284C7]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-4">Join the Awesome4Care Movement</h2>
            <p className="text-white/80 mb-7">Whether you're a healthcare professional, care provider, or family seeking support — we're here for you.</p>
            <Button asChild size="lg" className="bg-white hover:bg-white/90 text-[#005EB8] font-bold px-8">
              <Link to="/contact">Get in Touch <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
