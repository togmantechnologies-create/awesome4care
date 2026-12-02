import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  GraduationCap,
  Heart,
  BarChart3,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Award,
  Star,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { NewsletterSignup } from "@/components/newsletter-signup.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

// Reusable fade-in wrapper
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
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const dirMap = {
    up: { y: 40, x: 0 },
    left: { y: 0, x: -40 },
    right: { y: 0, x: 40 },
    none: { y: 0, x: 0 },
  };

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

const stats = [
  { value: "500+", label: "Trained Professionals", icon: GraduationCap },
  { value: "24/7", label: "Companionship Care Availability", icon: Clock },
  { value: "100%", label: "DBS-Checked Staff", icon: ShieldCheck },
  { value: "50+", label: "Partner NHS Trusts", icon: Award },
];

const pillars = [
  {
    icon: GraduationCap,
    color: "bg-[#0284C7]",
    tag: "Healthcare Training",
    headline: "Bridging the UK Skill Gap with Job-Ready Healthcare Professionals.",
    copy: "We empower individuals and medical enthusiasts with accredited clinical skillsets, duty of care ethics, and mandatory CQC compliance training. Reduce staff burn-out and onboard fully vetted, job-ready staff into your facility.",
    cta: "Explore Training Pathways",
    href: "/training",
    modules: ["Care Certificate & Mandatory Training", "Professional Ethics & NHS Values", "Fast-Track Placement Support"],
    image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
  },
  {
    icon: Heart,
    color: "bg-[#0D9488]",
    tag: "Companionship Care",
    headline: "Dedicated 24/7 Companionship Care, Scheduling & Vetted Staffing.",
    copy: "From day/night respite and appointments to daily routine assistance, our fully insured, DBS-checked caregivers offer dignified support for seniors and patients at home or in care settings.",
    cta: "Book Companionship Support",
    href: "/companion",
    modules: ["Appointment Escorting & Scheduling", "Day & Night Live-in & Respite Care", "Enhanced DBS-Checked Staff"],
    image: "https://images.unsplash.com/photo-1765896387403-3e6e0e44d7cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
  },
  {
    icon: BarChart3,
    color: "bg-[#005EB8]",
    tag: "Consulting",
    headline: "Strategic Advisory, Policy Guidance & Public Speaking.",
    copy: "Guiding healthcare organizations through regulatory frameworks, workforce optimization, and keynotes. Transforming global care practices into sustainable UK models.",
    cta: "Book a Consultation",
    href: "/consulting",
    modules: ["CQC Regulatory Readiness", "Workforce Optimization Strategy", "Keynote & Public Speaking"],
    image: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
  },
];

const testimonials = [
  {
    quote: "Awesome4Care transformed how we onboard carers. Their training program is thorough, ethical, and CQC-compliant. Our staff turnover dropped significantly.",
    name: "Dr. Sarah Mitchell",
    role: "Clinical Director, Midlands NHS Trust",
    rating: 5,
  },
  {
    quote: "The companion care service gave our mother the dignity and independence she deserves. The carer is DBS-checked and always professional. Total peace of mind.",
    name: "James Thornton",
    role: "Family Member, Birmingham",
    rating: 5,
  },
  {
    quote: "Their consulting work helped us pass our CQC inspection with an Outstanding rating. Practical, evidence-based, and incredibly well-informed on UK policy.",
    name: "Patricia Okafor",
    role: "Registered Manager, Southwark Care Home",
    rating: 5,
  },
];

const trustBadges = [
  "CQC-Aligned Training",
  "Enhanced DBS Checks",
  "Fully Insured Staff",
  "NHS Compliance Ready",
  "GDPR Compliant",
];

export default function HomePage() {
  useSeo({
    title: "CQC-Aligned Healthcare Training, Companionship Care & Consulting UK",
    description: "Awesome4Care provides CQC-aligned companionship care, accredited online healthcare training, and expert NHS consulting across the UK. DBS-checked staff. 98% satisfaction.",
  });

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center bg-[#0F172A] overflow-hidden pt-16 lg:pt-[92px]">
        {/* Animated background gradients */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#005EB8]/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0D9488]/15 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Hero image right side */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1730295003911-460cbe6a3886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80"
              alt="Healthcare professional"
              className="w-full h-full object-cover object-center"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-[#0F172A]/30" />
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 w-full">
          <div className="max-w-2xl xl:max-w-3xl">
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/30 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse" />
              <span className="text-[#7DD3FC] text-sm font-medium">CQC-Aligned UK Healthcare Services</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-[2rem] leading-[1.12] sm:text-5xl xl:text-6xl font-bold text-white sm:leading-[1.1] tracking-tight text-balance mb-6"
            >
              Restoring Balance to UK Healthcare Through{" "}
              <span className="text-[#0284C7]">Compassionate Care,</span>{" "}
              Industry-Ready Workforce {"&"} Expert Advisory.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl"
            >
              Alleviating pressure on NHS trusts, local authorities, and private care providers with CQC-aligned companion services, DBS-checked professionals, and accredited workforce development.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold px-6 shadow-xl shadow-blue-900/40 text-base"
              >
                <Link to="/companion">
                  Request Companionship Care
                  <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium px-6 text-base"
              >
                <Link to="/training">Join Our Workforce Training</Link>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-2"
            >
              {trustBadges.map((b) => (
                <span
                  key={b}
                  className="flex items-center gap-1.5 text-xs text-white/60 bg-white/5 border border-white/10 rounded-full px-3 py-1"
                >
                  <CheckCircle className="w-3 h-3 text-[#4ADE80]" />
                  {b}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1"
        >
          <span className="text-white/30 text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </section>

      {/* STATS BAR */}
      <section className="bg-[#005EB8] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <FadeIn key={label} delay={i * 0.1} direction="up">
                <div className="flex flex-col items-center text-center lg:px-8">
                  <Icon className="w-6 h-6 text-white/60 mb-2" />
                  <span className="text-3xl font-bold text-white">{value}</span>
                  <span className="text-white/70 text-sm mt-1">{label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section className="py-20 lg:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Our Core Services</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] text-balance">
              Three Pillars of Healthcare Excellence
            </h2>
            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto text-lg">
              From workforce development to compassionate care and strategic advisory — we cover every dimension of UK health sector transformation.
            </p>
          </FadeIn>

          <div className="space-y-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              const isEven = i % 2 === 1;
              return (
                <FadeIn key={pillar.tag} delay={0.1}>
                  <div
                    className={`bg-white rounded-2xl shadow-sm border border-[#E2E8F0] overflow-hidden flex flex-col lg:flex-row ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Image */}
                    <div className="lg:w-2/5 h-56 lg:h-auto overflow-hidden">
                      <img
                        src={pillar.image}
                        alt={pillar.tag}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Content */}
                    <div className="flex-1 p-8 lg:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-xl ${pillar.color} flex items-center justify-center shadow-lg`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-semibold text-[#0284C7] uppercase tracking-widest">{pillar.tag}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#0F172A] leading-tight mb-3">
                        {pillar.headline}
                      </h3>
                      <p className="text-[#64748B] leading-relaxed mb-5">{pillar.copy}</p>
                      <ul className="space-y-2 mb-6">
                        {pillar.modules.map((m) => (
                          <li key={m} className="flex items-center gap-2 text-sm text-[#334155]">
                            <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                            {m}
                          </li>
                        ))}
                      </ul>
                      <Button asChild className="w-fit bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold">
                        <Link to={pillar.href}>
                          {pillar.cta} <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONLINE TRAINING PROMO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Online Training</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] text-balance">
              CPD & IOSH Accredited Courses — From £25
            </h2>
            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto text-lg">
              Study at your own pace. Earn recognised certificates trusted by NHS trusts and CQC-regulated care providers across the UK.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { title: "Mental Health First Aid", price: "£35", duration: "1h 30m", accreditations: ["IIRSM", "Gatehouse Awards"], popular: true, id: "mental-health-first-aid" },
              { title: "Safeguarding Adults", price: "£35", duration: "1h 15m", accreditations: ["CPD"], popular: true, id: "safeguarding-adults" },
              { title: "Infection Control", price: "£25", duration: "1h", accreditations: ["CPD", "IIRSM"], popular: true, id: "infection-control" },
              { title: "The Care Certificate", price: "£30", duration: "16h 30m", accreditations: ["CPD"], popular: false, id: "care-certificate" },
            ].map((course, i) => (
              <FadeIn key={course.id} delay={i * 0.08}>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 hover:border-[#0284C7]/40 hover:shadow-md transition-all flex flex-col h-full">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-bold text-[#0F172A] text-sm leading-snug flex-1">{course.title}</h3>
                    {course.popular && (
                      <span className="shrink-0 text-[10px] font-semibold bg-[#F59E0B]/10 text-[#D97706] border border-[#F59E0B]/30 rounded-full px-2 py-0.5">Popular</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {course.accreditations.map(acc => (
                      <span key={acc} className="text-[10px] font-semibold bg-[#0284C7]/10 text-[#0284C7] border border-[#0284C7]/20 rounded-full px-2 py-0.5 uppercase">{acc}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-4 mt-auto">
                    <Clock className="w-3 h-3 text-[#0284C7]" />
                    {course.duration}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                    <span className="font-bold text-[#0F172A] text-lg">{course.price}</span>
                    <Link
                      to={`/online-training/checkout?courseId=${course.id}`}
                      className="text-xs font-semibold bg-[#0284C7] hover:bg-[#0369A1] text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Buy Now
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center">
            <Button asChild size="lg" className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-8">
              <Link to="/online-training">
                Browse All 40 Courses <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#0284C7]/10 rounded-full blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Why Awesome4Care</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 text-balance">
                Where Compassion Meets Clinical Excellence
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                We operate at the intersection of regulatory compliance, human dignity, and professional excellence — delivering services that NHS trusts, families, and care providers across the UK can rely on.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: ShieldCheck, title: "CQC-Aligned Standards", desc: "All services meet or exceed CQC inspection criteria" },
                  { icon: Users, title: "DBS-Verified Staff", desc: "Enhanced Disclosure & Barring Service checks for all carers" },
                  { icon: Award, title: "Accredited Training", desc: "Care Certificate compliant and CPD-accredited pathways" },
                  { icon: Clock, title: "24/7 Availability", desc: "Round-the-clock companionship care and emergency support" },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <Icon className="w-6 h-6 text-[#0284C7] mb-3" />
                    <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                    <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1730295003911-460cbe6a3886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                  alt="Care professional"
                  className="rounded-2xl w-full object-cover h-80 lg:h-[480px]"
                />
                <div className="absolute -bottom-4 -left-4 bg-[#0284C7] rounded-xl p-4 shadow-2xl max-w-[200px]">
                  <div className="text-white font-bold text-2xl">98%</div>
                  <div className="text-white/80 text-xs mt-1">Client satisfaction rate across all services</div>
                </div>
                <div className="absolute -top-4 -right-4 bg-[#16A34A] rounded-xl p-3 shadow-xl">
                  <CheckCircle className="w-6 h-6 text-white" />
                  <div className="text-white text-xs font-semibold mt-1">CQC Ready</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">What Our Partners Say</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="text-[#334155] leading-relaxed flex-1 italic text-sm mb-4">"{t.quote}"</p>
                  <div>
                    <div className="font-semibold text-[#0F172A] text-sm">{t.name}</div>
                    <div className="text-[#0284C7] text-xs">{t.role}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-[#F1F5F9] border-y border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Newsletter</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">Stay Ahead of UK Healthcare</h2>
            <p className="text-[#64748B] mb-8 max-w-xl mx-auto">
              Expert insights, CQC updates, training news and workforce tips — delivered to your inbox. No spam, unsubscribe anytime.
            </p>
            <NewsletterSignup source="homepage" />
          </FadeIn>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 bg-gradient-to-br from-[#005EB8] to-[#0284C7] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[60px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
              Ready to Transform Your Healthcare Journey?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Whether you need companionship care, workforce training, or strategic consulting — our team is ready to support you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white hover:bg-white/90 text-[#005EB8] font-bold px-8 shadow-xl"
              >
                <Link to="/contact">Book a Free Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-transparent hover:bg-white/10 text-white border border-white/40 px-8"
              >
                <Link to="/companion">Learn About Companionship Care</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
