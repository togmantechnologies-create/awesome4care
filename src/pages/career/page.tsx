import { Quote } from "lucide-react";
import { useSeo } from "@/hooks/use-seo.ts";
import CareerHero from "./_components/career-hero.tsx";
import OfferingsSection from "./_components/offerings-section.tsx";
import EnrolButton from "./_components/enrol-button.tsx";
import FadeIn from "./_components/fade-in.tsx";
import { BENEFITS, CAREER_IMAGES } from "./_lib/content.ts";

export default function CareerPage() {
  useSeo({
    title: "Career",
    brandSuffix: "Awesome4Care Ltd",
    description:
      "Explore healthcare career development, Care Certificate training, companionship care, mentorship, CV preparation and NHS career guidance with Awesome4Care Ltd.",
    ogImage: "https://hercules-cdn.com/file_B8Mv9jm8AEoYSend9cRcT4dt",
    canonical: "https://awesome4care.co.uk/career",
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      <CareerHero />

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-white dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn direction="left">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-3 block">Healthcare Career Development</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white mb-6 text-balance">
              BUILD YOUR FUTURE WITH AWESOME4CARE
            </h2>
            <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] mb-6" />
            <p className="text-[#475569] dark:text-slate-300 leading-relaxed mb-5">
              At Awesome4Care Ltd, we are passionate about training, empowering and connecting individuals with opportunities to develop their skills and pursue rewarding careers in the healthcare sector.
            </p>
            <p className="text-[#475569] dark:text-slate-300 leading-relaxed">
              Whether you are starting your journey into healthcare or looking to strengthen your existing skills, our training and career development programmes are designed to help you build the knowledge, confidence and professional readiness needed to take your next step.
            </p>
          </FadeIn>
          <FadeIn direction="right" delay={0.15} className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#BAE6FD] to-[#E0F2FE] dark:from-[#0284C7]/20 dark:to-transparent rounded-[2rem] rotate-2" />
            <img
              src={CAREER_IMAGES.mentorship}
              alt="Healthcare mentor guiding a trainee through one-to-one mentorship"
              className="relative rounded-3xl w-full h-[340px] sm:h-[440px] object-cover shadow-2xl"
            />
          </FadeIn>
        </div>
      </section>

      <OfferingsSection />

      {/* WHY CHOOSE */}
      <section className="py-20 sm:py-24 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#0284C7]/20 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">WHY CHOOSE AWESOME4CARE?</h2>
            <p className="text-white/70 leading-relaxed">
              We believe that building a successful healthcare career requires more than completing a training course. It takes the right knowledge, guidance, preparation and support.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <FadeIn key={b.title} delay={i * 0.08}>
                  <div className="h-full text-center bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#38BDF8]/40 transition-all duration-300">
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#0284C7]/20 border border-[#38BDF8]/30 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#38BDF8]" />
                    </div>
                    <h3 className="font-bold text-white text-sm tracking-wide uppercase mb-2">{b.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER INSPIRATION */}
      <section className="relative min-h-[560px] flex items-center overflow-hidden">
        <img
          src={CAREER_IMAGES.inspiration}
          alt="Healthcare support worker caring for an elderly patient"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0F172A]/95 via-[#0F172A]/70 to-[#0F172A]/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full flex justify-end">
          <FadeIn direction="right" className="max-w-xl">
            <Quote className="w-10 h-10 text-[#38BDF8] mb-5" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance mb-6">
              MAKE A DIFFERENCE. <span className="text-[#38BDF8]">BUILD A FUTURE.</span> INSPIRE LIVES.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Healthcare is more than a profession; it is an opportunity to make a meaningful difference in people's lives. Take the opportunity to develop your skills, discover your potential and build a future in a sector that makes a difference every day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ENROLMENT CTA */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-br from-[#005EB8] via-[#0284C7] to-[#0369A1] overflow-hidden">
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border-[40px] border-white/5" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <FadeIn className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 bg-white text-[#005EB8] rounded-full px-5 py-2 text-xs font-extrabold tracking-[0.2em] mb-7 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
            ENROLMENT NOW OPEN!
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance mb-6">
            DON'T JUST LOOK FOR A JOB — BUILD A CAREER WITH A FUTURE!
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-4 max-w-3xl mx-auto">
            Whether you are beginning your healthcare journey, changing careers or looking to develop professionally, Awesome4Care Ltd is here to help you take the next step.
          </p>
          <p className="text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Register your interest today and let us support your journey towards a rewarding healthcare career.
          </p>
          <EnrolButton tone="white" />
          <p className="text-white/75 text-sm pt-6">Start your healthcare career journey with Awesome4Care Ltd today.</p>
        </FadeIn>
      </section>

      {/* BRAND SIGN-OFF */}
      <section className="py-16 bg-white dark:bg-[#0B1220]">
        <FadeIn className="max-w-3xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#0284C7]" />
            <span className="w-2 h-2 rotate-45 bg-[#0284C7]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#0284C7]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[0.25em] text-[#0F172A] dark:text-white mb-3">AWESOME4CARE LTD</h2>
          <p className="font-serif italic text-[#0284C7] text-lg">
            Training, Empowering and Connecting Future Healthcare Professionals.
          </p>
        </FadeIn>
      </section>
    </div>
  );
}
