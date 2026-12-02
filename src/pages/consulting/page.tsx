import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  BarChart3,
  CheckCircle,
  ArrowRight,
  ClipboardCheck,
  Users,
  Mic2,
  Globe,
  TrendingUp,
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

const domains = [
  {
    icon: ClipboardCheck,
    color: "bg-[#005EB8]",
    title: "Regulatory Readiness & CQC Compliance",
    desc: "Mock inspections, policy auditing, quality assurance frameworks, and evidence preparation to ensure your facility is always inspection-ready.",
    points: ["Mock CQC Inspection Simulations", "Policy Gap Analysis", "Quality Assurance Frameworks", "Evidence Portfolio Preparation"],
  },
  {
    icon: Users,
    color: "bg-[#0284C7]",
    title: "Workforce Optimization Strategies",
    desc: "Reducing agency reliance, improving staff retention, developing ethical overseas integration programmes, and building sustainable care teams.",
    points: ["Staff Retention Planning", "Agency Cost Reduction", "International Workforce Integration", "HR Policy Development"],
  },
  {
    icon: Mic2,
    color: "bg-[#0D9488]",
    title: "Keynote & Public Speaking",
    desc: "Expert delivery on health policy, healthcare workforce sustainability, and empathetic care models at national and international summits.",
    points: ["National Health Conferences", "NHS & Local Authority Events", "Global Healthcare Summits", "Board-Level Advisory Presentations"],
  },
];

const engagements = [
  { icon: Globe, label: "International Reach", desc: "Speaking engagements across the UK, Europe, and globally" },
  { icon: TrendingUp, label: "Evidence-Based", desc: "Data-driven strategies grounded in UK regulatory frameworks" },
  { icon: ClipboardCheck, label: "CQC Expertise", desc: "Deep knowledge of CQC inspection criteria and expectations" },
  { icon: BarChart3, label: "Measurable Outcomes", desc: "Clear KPIs and reporting on all consulting engagements" },
];

export default function ConsultingPage() {
  useSeo({
    title: "NHS & Care Consulting",
    description: "Expert NHS and care provider consulting covering CQC readiness, workforce strategy, and regulatory compliance for UK healthcare organisations.",
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-center bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#005EB8]/20 rounded-full blur-[100px]" />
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
              src="https://images.unsplash.com/photo-1551836022-4c4c79ecde51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80"
              alt="Healthcare consulting"
              className="w-full object-cover min-h-[65vh]"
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
              <span className="text-[#0284C7] text-sm">Healthcare Consulting</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 bg-[#005EB8]/20 border border-[#005EB8]/30 rounded-full px-4 py-1.5 mb-5"
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#93C5FD]" />
              <span className="text-[#93C5FD] text-sm font-medium">Strategic Advisory & Public Speaking</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight text-balance mb-5"
            >
              Driving Innovation,{" "}
              <span className="text-[#0284C7]">Regulatory Compliance,</span>{" "}
              and Global Health Leadership.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/70 leading-relaxed mb-8"
            >
              Navigating the complexities of the UK healthcare landscape requires strategic insight, regulatory expertise, and forward-thinking leadership. Awesome4Care advises healthcare providers, councils, and global bodies on optimising service delivery, staff retention, and public engagement.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shadow-xl">
                <Link to="/contact">Book an Advisory Consultation <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Consulting Domains</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">Strategic Healthcare Advisory Services</h2>
            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto">
              From CQC audit readiness to global public speaking — we bring deep expertise across every dimension of healthcare leadership.
            </p>
          </FadeIn>
          <div className="space-y-6">
            {domains.map((d, i) => {
              const Icon = d.icon;
              return (
                <FadeIn key={d.title} delay={i * 0.1}>
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col lg:flex-row gap-6">
                    <div className={`w-12 h-12 rounded-xl ${d.color} flex items-center justify-center shadow-lg shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#0F172A] mb-2">{d.title}</h3>
                      <p className="text-[#64748B] leading-relaxed mb-4">{d.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {d.points.map((p) => (
                          <span key={p} className="flex items-center gap-1.5 text-xs bg-[#F1F5F9] text-[#334155] px-3 py-1.5 rounded-full">
                            <CheckCircle className="w-3 h-3 text-[#16A34A]" />
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <img
                src="https://images.unsplash.com/photo-1573496267526-08a69e46a409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
                alt="Healthcare consulting meeting"
                className="rounded-2xl w-full object-cover h-[420px]"
              />
            </FadeIn>
            <FadeIn direction="right" delay={0.15}>
              <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-4 block">Our Advantage</span>
              <h2 className="text-3xl font-bold text-white mb-5">
                Consulting Grounded in Real-World UK Healthcare
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Our consultants bring frontline clinical experience, CQC inspection knowledge, and international health policy expertise — providing guidance that is both practical and transformative.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {engagements.map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <Icon className="w-6 h-6 text-[#0284C7] mb-2" />
                    <div className="text-white font-semibold text-sm mb-1">{label}</div>
                    <div className="text-white/50 text-xs">{desc}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#005EB8] to-[#0284C7]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-4">Ready for Expert Healthcare Advisory?</h2>
            <p className="text-white/80 mb-7">Schedule a confidential consultation to discuss your organisation's strategic needs.</p>
            <Button asChild size="lg" className="bg-white hover:bg-white/90 text-[#005EB8] font-bold px-8">
              <Link to="/contact">Book an Advisory Consultation</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
