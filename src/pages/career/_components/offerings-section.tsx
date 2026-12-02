import { CheckCircle2 } from "lucide-react";
import FadeIn from "./fade-in.tsx";
import { CAREER_IMAGES, OFFERINGS, PATHWAYS, PATHWAYS_OFFERING } from "../_lib/content.ts";

export default function OfferingsSection() {
  const PathIcon = PATHWAYS_OFFERING.icon;
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-[#F0F9FF] to-white dark:from-[#0F172A] dark:to-[#0B1220]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white text-balance">
            Everything You Need to Launch a UK Healthcare Career
          </h2>
          <p className="text-[#64748B] dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            From Care Certificate training and companionship care training to healthcare mentorship and NHS career guidance.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OFFERINGS.map((o, i) => {
            const Icon = o.icon;
            return (
              <FadeIn key={o.title} delay={(i % 3) * 0.08}>
                <article className="group relative h-full bg-white dark:bg-[#1E293B] border border-[#E0F2FE] dark:border-white/10 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-sky-900/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <span className="absolute top-5 right-6 text-5xl font-extrabold text-[#E0F2FE] dark:text-white/5 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#005EB8] flex items-center justify-center mb-5 shadow-lg shadow-sky-700/30 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="relative font-bold text-lg text-[#0F172A] dark:text-white mb-3 uppercase tracking-tight">{o.title}</h3>
                  <p className="relative text-[#64748B] dark:text-slate-400 text-sm leading-relaxed">{o.desc}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {/* Featured 7th offering: career pathways */}
        <FadeIn className="pt-6">
          <article className="grid lg:grid-cols-5 rounded-3xl overflow-hidden bg-[#0F172A] shadow-2xl shadow-sky-900/20">
            <div className="lg:col-span-2 relative min-h-[240px]">
              <img src={CAREER_IMAGES.skills} alt="Healthcare students in a practical clinical skills session" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent to-[#0F172A]/60" />
            </div>
            <div className="lg:col-span-3 p-8 sm:p-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#0284C7] flex items-center justify-center shrink-0">
                  <PathIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-[#38BDF8] text-xs font-bold tracking-widest">07</span>
                  <h3 className="font-bold text-xl text-white uppercase tracking-tight">{PATHWAYS_OFFERING.title}</h3>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed mb-6">{PATHWAYS_OFFERING.desc}</p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {PATHWAYS.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white hover:bg-white/10 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
