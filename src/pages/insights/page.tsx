import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef, useEffect } from "react";
import { BookOpen, ArrowRight, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }} className={className}>
      {children}
    </motion.div>
  );
}

function ArticleCardSkeleton() {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm flex flex-col">
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  useSeo({ title: "UK Healthcare Insights & Expert Guidance", description: "Expert commentary, practical guides, and policy analysis for UK healthcare professionals and care providers." });

  const articles = useQuery(api.articles.list);
  const seed = useMutation(api.articles.seed);

  useEffect(() => {
    if (articles !== undefined && articles.length === 0) {
      seed({}).catch(() => {});
    }
  }, [articles, seed]);

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative py-20 bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0284C7]/15 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex items-center gap-2 mb-5">
            <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-[#0284C7] text-sm">Insights</span>
          </motion.div>
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }} className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/30 rounded-full px-4 py-1.5 mb-5">
              <BookOpen className="w-3.5 h-3.5 text-[#7DD3FC]" />
              <span className="text-[#7DD3FC] text-sm font-medium">Healthcare Knowledge Hub</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }} className="text-4xl sm:text-5xl font-bold text-white text-balance mb-4">
              UK Healthcare Insights {"&"} Expert Guidance
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-white/70 text-lg">
              Expert commentary, practical guides, and policy analysis for healthcare professionals, care providers, and families navigating the UK care landscape.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles === undefined ? (
              Array.from({ length: 6 }).map((_, i) => (
                <ArticleCardSkeleton key={i} />
              ))
            ) : (
              articles.map((a, i) => (
                <FadeIn key={a._id} delay={i * 0.07}>
                  <Link to={"/insights/article?slug=" + a.slug} className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-pointer group">
                    <div className="h-44 overflow-hidden">
                      <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-semibold text-white px-3 py-1 rounded-full ${a.categoryColor}`}>{a.category}</span>
                        <div className="flex items-center gap-1 text-xs text-[#94A3B8]">
                          <Clock className="w-3 h-3" />
                          {a.readTime}
                        </div>
                      </div>
                      <h3 className="font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#0284C7] transition-colors">{a.title}</h3>
                      <p className="text-[#64748B] text-sm leading-relaxed line-clamp-3 flex-1 mb-4">{a.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#94A3B8]">{new Date(a._creationTime).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                        <span className="flex items-center gap-1 text-[#0284C7] text-sm font-medium">
                          Read more <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0F172A]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-white mb-4">Stay Ahead of UK Healthcare</h2>
            <p className="text-white/60 mb-7">Have a question or want expert guidance? Speak directly with our team.</p>
            <Button asChild size="lg" className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold px-8">
              <Link to="/contact">Contact Our Experts <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
