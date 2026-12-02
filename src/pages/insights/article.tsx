import { useSearchParams, Link } from "react-router-dom";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Share2, ChevronRight } from "lucide-react";
import { TwitterLogo, FacebookLogo, LinkedinLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { useSeo } from "@/hooks/use-seo.ts";
import { toast } from "sonner";

function ArticleSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-64 w-full rounded-2xl" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-[#0F172A]">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function ArticleBody({ body }: { body: string }) {
  const lines = body.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="text-2xl font-bold text-[#0F172A] mt-8 mb-3">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="text-xl font-semibold text-[#0F172A] mt-6 mb-2">{line.slice(4)}</h3>);
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={key++} className="text-[#334155] leading-relaxed mb-1 ml-4 list-disc">
          {renderInline(line.slice(2))}
        </li>
      );
    } else if (/^\d+\. /.test(line)) {
      elements.push(
        <li key={key++} className="text-[#334155] leading-relaxed mb-1 ml-4 list-decimal">
          {renderInline(line.replace(/^\d+\. /, ""))}
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="mb-2" />);
    } else {
      elements.push(<p key={key++} className="text-[#334155] leading-relaxed mb-4">{renderInline(line)}</p>);
    }
  }

  return <div className="prose-like">{elements}</div>;
}

export default function ArticlePage() {
  const [params] = useSearchParams();
  const slug = params.get("slug") ?? "";
  const article = useQuery(api.articles.getBySlug, slug ? { slug } : "skip");
  const allArticles = useQuery(api.articles.list);
  const seed = useMutation(api.articles.seed);

  useSeo({
    title: article ? article.title : "Article",
    description: article ? article.excerpt : "Read the latest healthcare insights from Awesome4Care.",
    ogImage: article?.image,
  });

  useEffect(() => {
    if (allArticles !== undefined && allArticles.length === 0) {
      seed({}).catch(() => {});
    }
  }, [allArticles, seed]);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = article?.title ?? "";

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => toast.success("Link copied to clipboard!"));
  };

  if (article === undefined) return (
    <div className="pt-16 lg:pt-[92px]">
      <ArticleSkeleton />
    </div>
  );

  if (article === null) return (
    <div className="pt-16 lg:pt-[92px] min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[#0F172A] mb-3">Article not found</h1>
        <Button asChild><Link to="/insights">Back to Insights</Link></Button>
      </div>
    </div>
  );

  const related = (allArticles ?? []).filter(a => a.slug !== slug).slice(0, 3);

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* Hero */}
      <section className="relative bg-[#0F172A] py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0284C7]/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="flex items-center gap-2 mb-5 text-sm">
            <Link to="/" className="text-white/40 hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <Link to="/insights" className="text-white/40 hover:text-white/70 transition-colors">Insights</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-[#0284C7] line-clamp-1">{article.category}</span>
          </motion.div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}
            className={`inline-block text-xs font-semibold text-white px-3 py-1 rounded-full mb-4 ${article.categoryColor}`}>
            {article.category}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            className="text-3xl sm:text-4xl font-bold text-white leading-tight text-balance mb-4">
            {article.title}
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 text-white/50 text-sm">
            <span className="font-medium text-white/70">{article.author}</span>
            {article.authorRole && <span>{article.authorRole}</span>}
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime}</span>
          </motion.div>
        </div>
      </section>

      {/* Hero image */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-8 mb-10">
        <motion.img
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          src={article.image}
          alt={article.title}
          className="w-full h-64 sm:h-80 object-cover rounded-2xl shadow-2xl"
        />
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <ArticleBody body={article.body} />

        {/* Share */}
        <div className="mt-12 pt-8 border-t border-[#E2E8F0]">
          <p className="text-sm font-semibold text-[#64748B] mb-3 flex items-center gap-2"><Share2 className="w-4 h-4" />Share this article</p>
          <div className="flex flex-wrap gap-3">
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-black/80 transition-colors cursor-pointer">
              <TwitterLogo className="w-4 h-4" /> Share on X
            </a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] text-white text-sm font-medium rounded-lg hover:bg-[#1562c4] transition-colors cursor-pointer">
              <FacebookLogo className="w-4 h-4" /> Share on Facebook
            </a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white text-sm font-medium rounded-lg hover:bg-[#084f96] transition-colors cursor-pointer">
              <LinkedinLogo className="w-4 h-4" /> Share on LinkedIn
            </a>
            <button onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-[#F1F5F9] text-[#334155] text-sm font-medium rounded-lg hover:bg-[#E2E8F0] transition-colors cursor-pointer">
              Copy Link
            </button>
          </div>
        </div>

        <div className="mt-8">
          <Button asChild variant="secondary" className="gap-2">
            <Link to="/insights"><ArrowLeft className="w-4 h-4" /> Back to Insights</Link>
          </Button>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Related Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((a) => (
                <Link key={a._id} to={`/insights/article?slug=${a.slug}`}
                  className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#0284C7]/30 transition-all group">
                  <div className="h-36 overflow-hidden">
                    <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <span className={`text-[10px] font-semibold text-white px-2.5 py-1 rounded-full ${a.categoryColor} inline-block mb-2`}>{a.category}</span>
                    <h3 className="font-bold text-[#0F172A] text-sm line-clamp-2 group-hover:text-[#0284C7] transition-colors">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
