import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  GraduationCap,
  CheckCircle,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Users,
  Stethoscope,
  Building2,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const dirMap = { up: { y: 40, x: 0 }, left: { y: 0, x: -40 }, right: { y: 0, x: 40 }, none: { y: 0, x: 0 } };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const modules = [
  {
    icon: BookOpen,
    title: "The Care Certificate & Mandatory Training",
    desc: "Infection control, safeguarding adults/children, moving & handling, and medication administration.",
    color: "bg-[#0284C7]",
  },
  {
    icon: ShieldCheck,
    title: "Professional Ethics & UK NHS Values",
    desc: "Person-centered care, dignity, data protection (GDPR), and duty of candour.",
    color: "bg-[#0D9488]",
  },
  {
    icon: Building2,
    title: "Recruitment & Fast-Track Placement",
    desc: "Direct pathways into NHS trusts, domiciliary care agencies, and private care homes.",
    color: "bg-[#005EB8]",
  },
];

const outcomes = [
  "Fully CQC-compliant certificates upon completion",
  "Direct placement support with NHS and private sector partners",
  "Mandatory training that meets regulatory inspection criteria",
  "CPD-accredited continuing education pathways",
  "Cohort-based training with peer support networks",
  "Expert facilitators with clinical and operational experience",
];

const placements = [
  { icon: Stethoscope, label: "NHS Trusts", desc: "Acute, community, and mental health" },
  { icon: Building2, label: "Private Care Homes", desc: "Residential and nursing homes" },
  { icon: Users, label: "Domiciliary Agencies", desc: "Home care and community support" },
  { icon: GraduationCap, label: "Training Partnerships", desc: "Ongoing CPD and upskilling" },
];

export default function TrainingPage() {
  useSeo({
    title: "CQC-Aligned Healthcare Training",
    description: "Accredited, CQC-aligned healthcare training courses in the UK. CPD-certified programmes for care staff, from induction to advanced clinical skills.",
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0284C7]/15 rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <img
              src="https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80"
              alt="Healthcare training"
              className="w-full h-full object-cover min-h-[60vh]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/50 to-transparent" />
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-5"
            >
              <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3 text-white/30" />
              <span className="text-[#0284C7] text-sm">Healthcare Training</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/30 rounded-full px-4 py-1.5 mb-5"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#7DD3FC]" />
              <span className="text-[#7DD3FC] text-sm font-medium">CQC-Compliant Training Pathways</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight text-balance mb-5"
            >
              Transforming Passion into Practice:{" "}
              <span className="text-[#0284C7]">CQC-Compliant Healthcare Training</span> {"&"} Direct Placement.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/70 leading-relaxed mb-8"
            >
              The UK healthcare sector is facing unprecedented staffing pressures. At Awesome4Care, we bridge the deficit by preparing enthusiastic candidates with essential clinical skills, ethics, and practical operational exposure. We don't just train — we place work-ready professionals where they are needed most.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shadow-xl">
                <Link to="/contact">Enroll in Next Training Cohort <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border border-white/20">
                <Link to="/contact">Request Trained Staff for Your Facility</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Training Modules</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">Key Training Modules</h2>
            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto">
              Our curriculum is designed to meet CQC standards and prepare candidates for immediate deployment in UK care settings.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {modules.map((m, i) => {
              const Icon = m.icon;
              return (
                <FadeIn key={m.title} delay={i * 0.1}>
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                    <div className={`w-12 h-12 rounded-xl ${m.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-lg mb-2">{m.title}</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <img
                src="https://images.unsplash.com/photo-1586534738560-438efdf1d205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
                alt="Medical professional training"
                className="rounded-2xl w-full object-cover h-80 lg:h-[460px]"
              />
            </FadeIn>
            <FadeIn direction="right" delay={0.15}>
              <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">What You Gain</span>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-6">Training Outcomes & Guarantees</h2>
              <ul className="space-y-3 mb-8">
                {outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#16A34A] mt-0.5 shrink-0" />
                    <span className="text-[#334155]">{o}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold">
                <Link to="/contact">Enroll Today <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* PLACEMENT PATHWAYS */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Placement Partners</span>
            <h2 className="text-3xl font-bold text-white">Direct Placement Pathways</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {placements.map((p, i) => {
              const Icon = p.icon;
              return (
                <FadeIn key={p.label} delay={i * 0.1}>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
                    <Icon className="w-8 h-8 text-[#0284C7] mx-auto mb-3" />
                    <div className="text-white font-semibold mb-1">{p.label}</div>
                    <div className="text-white/50 text-xs">{p.desc}</div>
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Healthcare Career?</h2>
            <p className="text-white/80 mb-7">Join the next training cohort and fast-track your placement into the UK care sector.</p>
            <Button asChild size="lg" className="bg-white hover:bg-white/90 text-[#005EB8] font-bold px-8">
              <Link to="/contact">Enroll in Next Cohort</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
