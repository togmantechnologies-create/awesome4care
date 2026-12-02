import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { ConvexError } from "convex/values";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { CheckCircle, Mail } from "lucide-react";
import { cn } from "@/lib/utils.ts";

export function NewsletterSignup({ source = "website", className }: { source?: string; className?: string }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = useMutation(api.newsletter.subscribe);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) { setError("Please enter your email address."); return; }
    if (!consent) { setError("Please agree to receive our newsletter."); return; }
    setLoading(true);
    try {
      await subscribe({ email, name: name || undefined, gdprConsent: true, source });
      setSubmitted(true);
    } catch (err) {
      if (err instanceof ConvexError) {
        const data = err.data as { message?: string };
        setError(data.message ?? "Something went wrong. Please try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className={cn("flex flex-col items-center gap-3 py-4", className)}>
        <div className="w-12 h-12 rounded-full bg-[#F0FDF4] flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-[#16A34A]" />
        </div>
        <p className="font-semibold text-[#0F172A]">You're subscribed!</p>
        <p className="text-sm text-[#64748B]">Thank you for joining. Expect expert healthcare insights in your inbox soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("w-full max-w-lg mx-auto", className)}>
      <div className="flex flex-col sm:flex-row gap-3 mb-3">
        <Input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-white border-[#E2E8F0]"
        />
        <Input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-white border-[#E2E8F0]"
        />
      </div>
      <div className="flex items-start gap-2 mb-4 text-left">
        <input
          type="checkbox"
          id={`consent-${source}`}
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 cursor-pointer accent-[#0284C7]"
        />
        <label htmlFor={`consent-${source}`} className="text-xs text-[#64748B] cursor-pointer leading-relaxed">
          I agree to receive healthcare insights and updates from Awesome4Care. We respect your privacy and you can unsubscribe at any time. View our <span className="text-[#0284C7] underline">Privacy Policy</span>.
        </label>
      </div>
      {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold px-8">
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Subscribing...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Subscribe Free
          </span>
        )}
      </Button>
    </form>
  );
}
