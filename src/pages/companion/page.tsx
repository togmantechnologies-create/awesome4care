import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Heart,
  CheckCircle,
  ArrowRight,
  Clock,
  ShieldCheck,
  CalendarCheck,
  Moon,
  MapPin,
  Phone,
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

const services = [
  {
    icon: CalendarCheck,
    color: "bg-[#0284C7]",
    title: "Appointment & Logistics Scheduling",
    desc: "Escorting clients to NHS hospital visits, GP consultations, specialist appointments, pharmacy collections, and social outings with full dignity and respect.",
  },
  {
    icon: Clock,
    color: "bg-[#0D9488]",
    title: "Day & Night Companionship Care",
    desc: "Flexible block hours: 4, 8, 12, or 24-hour overnight shifts providing presence, conversation, and peace of mind for clients and their families.",
  },
  {
    icon: ShieldCheck,
    color: "bg-[#005EB8]",
    title: "Compliance Guarantee",
    desc: "Enhanced DBS-cleared staff, fully insured, with automated care logs for complete family visibility and CQC-aligned record-keeping.",
  },
  {
    icon: Heart,
    color: "bg-[#16A34A]",
    title: "Emotional & Social Support",
    desc: "Regular companionship, meaningful conversation, and engagement activities to combat loneliness and support mental wellbeing.",
  },
  {
    icon: Moon,
    color: "bg-[#7C3AED]",
    title: "Live-in & Respite Care",
    desc: "Overnight presence for those with complex needs, giving family carers well-deserved rest and confidence in continued safety.",
  },
  {
    icon: MapPin,
    color: "bg-[#DC2626]",
    title: "Community & Social Integration",
    desc: "Supporting clients to remain active participants in their communities — from local events to regular social activities.",
  },
];

const careSteps = [
  { step: "01", title: "Free Assessment", desc: "We conduct a no-obligation care needs assessment to understand your unique requirements." },
  { step: "02", title: "Care Plan Creation", desc: "A personalised care plan is developed in partnership with the client and their family." },
  { step: "03", title: "Carer Matching", desc: "We match you with a DBS-checked, trained companion whose personality aligns with yours." },
  { step: "04", title: "Care Commencement", desc: "Services begin with a supervised introductory visit and ongoing family communication." },
];

export default function CompanionPage() {
  useSeo({
    title: "Companion Care Services",
    description: "Dignified, DBS-checked companion care across the UK. Flexible visiting and live-in support tailored to help people live independently at home.",
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-center bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0D9488]/15 rounded-full blur-[100px]" />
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
              src="https://images.unsplash.com/photo-1765896387403-3e6e0e44d7cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80"
              alt="Elderly companion care"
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
              <span className="text-[#0D9488] text-sm">Companionship Care</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 bg-[#0D9488]/20 border border-[#0D9488]/30 rounded-full px-4 py-1.5 mb-5"
            >
              <Heart className="w-3.5 h-3.5 text-[#5EEAD4]" />
              <span className="text-[#5EEAD4] text-sm font-medium">DBS-Checked, Fully Insured Care</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight text-balance mb-5"
            >
              Human Connection, Safety, and Dignity —{" "}
              <span className="text-[#0D9488]">Tailored Companionship Care</span> Whenever You Need It.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/70 leading-relaxed mb-8"
            >
              Loneliness and lack of structured daily support can hinder recovery and wellbeing. Awesome4Care provides flexible, fully vetted companion services designed around your routine. Whether it's overnight presence, appointment escorting, or daily engagement, we bring peace of mind to families across the UK.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold shadow-xl">
                <Link to="/contact">Schedule a Free Care Assessment <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border border-white/20">
                <a href="tel:+447762945686" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Call Us Now
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE BADGES */}
      <div className="bg-[#F0FDF4] border-y border-[#BBF7D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-center gap-6 text-sm">
          {["Enhanced DBS Checked", "Fully Insured Staff", "CQC-Aligned Practices", "Automated Care Logs", "24/7 Availability"].map((b) => (
            <div key={b} className="flex items-center gap-2 text-[#166534] font-medium">
              <CheckCircle className="w-4 h-4 text-[#16A34A]" />
              {b}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICE SPECTRUM */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0D9488] text-sm font-semibold uppercase tracking-widest mb-3 block">Service Spectrum</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">Comprehensive Companion Services</h2>
            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto">
              Tailored care that adapts to your schedule, your needs, and your preferences — delivered with dignity and professionalism.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <FadeIn key={s.title} delay={i * 0.08}>
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                    <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-[#0F172A] mb-2">{s.title}</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0D9488] text-sm font-semibold uppercase tracking-widest mb-3 block">Our Process</span>
            <h2 className="text-3xl font-bold text-white">How Companionship Care Works</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {careSteps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1}>
                <div className="relative">
                  <div className="text-[#0D9488] text-5xl font-bold opacity-20 mb-3">{s.step}</div>
                  <h4 className="text-white font-semibold text-lg mb-2">{s.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CARE HOURS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <span className="text-[#0D9488] text-sm font-semibold uppercase tracking-widest mb-3 block">Flexible Scheduling</span>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-5">Care Hours That Fit Your Life</h2>
              <p className="text-[#64748B] mb-6 leading-relaxed">
                We understand that care needs don't follow a fixed schedule. Our flexible block-hour system lets you book exactly the support you need, when you need it.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {["4-Hour Visits", "8-Hour Day Shifts", "12-Hour Extended Shifts", "24-Hour Live-in Care"].map((h) => (
                  <div key={h} className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-4 text-center">
                    <CheckCircle className="w-5 h-5 text-[#16A34A] mx-auto mb-2" />
                    <span className="text-[#166534] font-medium text-sm">{h}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold">
                <Link to="/contact">Schedule Your Free Assessment <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </FadeIn>
            <FadeIn direction="right" delay={0.15}>
              <img
                src="https://images.unsplash.com/photo-1765896387493-b473e1c0fb78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
                alt="Elderly companion care"
                className="rounded-2xl w-full object-cover h-[400px]"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#0D9488] to-[#0284C7]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-4">Start Your Care Journey Today</h2>
            <p className="text-white/80 mb-7">Our care team is available to discuss your needs and arrange a free, no-obligation assessment.</p>
            <Button asChild size="lg" className="bg-white hover:bg-white/90 text-[#0D9488] font-bold px-8">
              <Link to="/contact">Schedule a Free Care Assessment</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
