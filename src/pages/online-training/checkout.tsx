import { useSearchParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ShieldCheck, Lock, CreditCard, ArrowLeft, GraduationCap, Clock, Award } from "lucide-react";
import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Button } from "@/components/ui/button.tsx";
import { toast } from "sonner";
import { cn } from "@/lib/utils.ts";

// Course data lookup (price in pence for Stripe)
const courseData: Record<string, { title: string; price: number; duration: string; accreditations: string[] }> = {
  "autism-awareness": { title: "Autism Awareness", price: 2500, duration: "30 mins", accreditations: ["CPD"] },
  "basic-fire-safety-care-homes": { title: "Basic Fire Safety Awareness for Care Homes", price: 2500, duration: "1h", accreditations: ["IOSH", "IIRSM", "Gatehouse Awards", "CPD"] },
  "children-mental-health": { title: "Children and Young People's Mental Health", price: 3500, duration: "1h 30m", accreditations: ["CPD", "IIRSM"] },
  "dementia-awareness": { title: "Dementia Awareness", price: 2500, duration: "25 mins", accreditations: ["CPD"] },
  "depression-awareness": { title: "Depression Awareness", price: 3500, duration: "45 mins", accreditations: ["CPD", "IIRSM"] },
  "diabetes-awareness": { title: "Diabetes Awareness", price: 2500, duration: "45 mins", accreditations: ["CPD"] },
  "dignity-and-privacy": { title: "Dignity and Privacy", price: 2500, duration: "50 mins", accreditations: ["CPD"] },
  "drug-alcohol-awareness": { title: "Drug and Alcohol Awareness", price: 3500, duration: "1h 20m", accreditations: ["CPD", "IIRSM", "Institute of Hospitality"] },
  "duty-of-care": { title: "Duty of Care", price: 2500, duration: "50 mins", accreditations: ["CPD"] },
  "emergency-first-aid-irish": { title: "Emergency First Aid at Work For Irish Audiences", price: 3500, duration: "2h 30m", accreditations: ["IIRSM"] },
  "emergency-first-aid-refresher": { title: "Emergency First Aid at Work - Online Annual Refresher", price: 3500, duration: "2h 30m", accreditations: ["IIRSM", "Institute of Hospitality", "CPD"] },
  "end-of-life-care": { title: "End of Life Care", price: 2500, duration: "25 mins", accreditations: ["CPD"] },
  "epilepsy-awareness": { title: "Epilepsy Awareness", price: 2500, duration: "30 mins", accreditations: ["CPD"] },
  "equality-diversity": { title: "Equality, Diversity and Discrimination", price: 3500, duration: "1h 10m", accreditations: ["CPD"] },
  "fire-marshal-care-homes": { title: "Fire Marshal for Care Homes", price: 3500, duration: "3h 40m", accreditations: ["CPD", "Gatehouse Awards", "IIRSM"] },
  "handling-information": { title: "Handling Information in a Care Setting", price: 2500, duration: "20 mins", accreditations: ["CPD"] },
  "health-safety-care-setting": { title: "Health and Safety in a Care Setting", price: 2500, duration: "1h 20m", accreditations: ["CPD", "IIRSM"] },
  "infection-control": { title: "Infection Control", price: 2500, duration: "1h", accreditations: ["CPD", "IIRSM"] },
  "eyfs-intro": { title: "Introduction to Early Years Foundation Stage", price: 2500, duration: "1h", accreditations: ["CPD"] },
  "safe-handling-medicines": { title: "Introduction to the Safe Handling of Medicines", price: 2500, duration: "1h", accreditations: ["CPD"] },
  "learning-disability-awareness": { title: "Learning Disability Awareness", price: 2500, duration: "50 mins", accreditations: ["CPD"] },
  "occupational-health": { title: "Managing Occupational Health and Wellbeing", price: 3500, duration: "1h 30m", accreditations: ["CPD"] },
  "mca-dols": { title: "Mental Capacity Act and Deprivation of Liberty Safeguards (MCA and DOLS)", price: 2500, duration: "1h 15m", accreditations: ["CPD"] },
  "mental-health-awareness": { title: "Mental Health Awareness", price: 2500, duration: "25 mins", accreditations: ["CPD"] },
  "mental-health-first-aid": { title: "Mental Health First Aid", price: 3500, duration: "1h 30m", accreditations: ["IIRSM", "Gatehouse Awards"] },
  "moving-handling-people": { title: "Moving and Handling People", price: 2500, duration: "2h 30m", accreditations: ["CPD"] },
  "nutrition-hydration": { title: "Nutrition and Hydration", price: 2500, duration: "1h 5m", accreditations: ["CPD"] },
  "paediatric-first-aid": { title: "Paediatric First Aid", price: 3500, duration: "1h 55m", accreditations: ["CPD", "IIRSM"] },
  "person-centred-care": { title: "Person-Centred Care", price: 2500, duration: "45 mins", accreditations: ["CPD"] },
  "positive-handling-schools": { title: "Positive Handling in Schools", price: 2500, duration: "1h 40m", accreditations: ["CPD"] },
  "prevent-duty": { title: "Prevent Duty", price: 3500, duration: "1h 5m", accreditations: ["CPD", "IIRSM"] },
  "principles-communication": { title: "Principles of Communication", price: 2500, duration: "1h 15m", accreditations: ["CPD"] },
  "safeguarding-adults": { title: "Safeguarding Adults", price: 3500, duration: "1h 15m", accreditations: ["CPD"] },
  "safeguarding-children": { title: "Safeguarding Children", price: 3500, duration: "1h 15m", accreditations: ["CPD"] },
  "sharps-awareness": { title: "Sharps Awareness", price: 2500, duration: "55 mins", accreditations: ["IOSH", "CPD", "IIRSM"] },
  "stroke-awareness": { title: "Stroke Awareness", price: 2500, duration: "55 mins", accreditations: ["CPD"] },
  "supervising-mental-health": { title: "Supervising Mental Health at Work", price: 3500, duration: "25 mins", accreditations: ["CPD", "IIRSM"] },
  "care-certificate": { title: "The Care Certificate", price: 3000, duration: "16h 30m", accreditations: ["CPD"] },
  "understanding-role-in-care": { title: "Understanding your Role in Care", price: 2500, duration: "40 mins", accreditations: ["CPD"] },
  "personal-development": { title: "Your Personal Development", price: 2500, duration: "35 mins", accreditations: ["CPD"] },
};

export default function CheckoutPage() {
  const [params] = useSearchParams();
  const courseId = params.get("courseId") ?? "";
  const course = courseData[courseId];
  const [loading, setLoading] = useState(false);

  const createCheckoutSession = useAction(api.payments.createCheckoutSession);

  const handleCheckout = async () => {
    if (!course) return;
    setLoading(true);
    try {
      const { url } = await createCheckoutSession({
        courseId,
        courseTitle: course.title,
        coursePrice: course.price,
        successUrl: `${window.location.origin}/online-training/success?course=${encodeURIComponent(course.title)}`,
        cancelUrl: `${window.location.origin}/online-training/cancel`,
      });
      if (url) {
        window.location.href = url;
      } else {
        toast.error("Could not create checkout session. Please try again.");
      }
    } catch {
      toast.error("Payment failed to initialise. Please check your Stripe configuration.");
    } finally {
      setLoading(false);
    }
  };

  const accreditationColors: Record<string, string> = {
    CPD: "bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7]/20",
    IOSH: "bg-[#0D9488]/10 text-[#0D9488] border-[#0D9488]/20",
    IIRSM: "bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20",
    "Gatehouse Awards": "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20",
    "Institute of Hospitality": "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20",
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-16 lg:pt-[92px] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        className="w-full max-w-md"
      >
        <Link
          to="/online-training"
          className="inline-flex items-center gap-2 text-[#64748B] hover:text-[#0284C7] text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xl overflow-hidden">
          {/* Top accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0284C7] to-[#0D9488]" />

          <div className="p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#0284C7]/10 border border-[#0284C7]/20 flex items-center justify-center mb-5">
              <GraduationCap className="w-7 h-7 text-[#0284C7]" />
            </div>

            <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Secure Checkout</h1>
            <p className="text-[#64748B] text-sm mb-5">You are purchasing:</p>

            {course ? (
              <>
                {/* Course summary */}
                <div className="bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-4 mb-5">
                  <h2 className="font-semibold text-[#0F172A] text-base leading-snug mb-3">
                    {course.title}
                  </h2>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {course.accreditations.map((acc) => (
                      <span
                        key={acc}
                        className={cn(
                          "text-[10px] font-semibold border rounded-full px-2 py-0.5 uppercase tracking-wide",
                          accreditationColors[acc] ?? "bg-gray-100 text-gray-600 border-gray-200"
                        )}
                      >
                        {acc}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[#64748B] text-sm">
                      <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-[#64748B] text-sm">
                      <Award className="w-3.5 h-3.5 text-[#0284C7]" />
                      CPD Certificate included
                    </div>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between py-4 border-t border-b border-[#F1F5F9] mb-5">
                  <span className="text-[#64748B] font-medium">Total (incl. VAT)</span>
                  <span className="text-2xl font-bold text-[#0F172A]">
                    £{(course.price / 100).toFixed(2)}
                  </span>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={loading}
                  size="lg"
                  className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold shadow-lg shadow-blue-200 mb-4"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Redirecting to Stripe...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Pay £{(course.price / 100).toFixed(2)} Securely
                    </span>
                  )}
                </Button>
              </>
            ) : (
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 mb-5 text-sm text-[#991B1B]">
                Course not found. Please go back and select a course.
              </div>
            )}

            {/* Accepted payments */}
            <div className="flex items-center justify-center gap-3 mb-4 text-[#94A3B8]">
              <CreditCard className="w-4 h-4" />
              <span className="text-xs">Visa · Mastercard · American Express · Apple Pay · Google Pay</span>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#94A3B8]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
              256-bit SSL Encrypted — Powered by Stripe
            </div>
          </div>
        </div>

        {/* Setup notice if no Stripe keys */}
        <div className="mt-4 bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-4 text-xs text-[#92400E]">
          <span className="font-semibold">Admin note:</span> Add{" "}
          <span className="font-mono bg-[#FEF3C7] px-1 rounded">STRIPE_SECRET_KEY</span> to
          your Secrets tab (Advanced settings) to activate live payments.
        </div>
      </motion.div>
    </div>
  );
}
