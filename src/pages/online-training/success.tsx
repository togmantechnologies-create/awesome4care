import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { CheckCircle, GraduationCap, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

export default function PaymentSuccessPage() {
  const [params] = useSearchParams();
  const courseTitle = params.get("course") ?? "your course";

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-16 lg:pt-[92px] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        className="w-full max-w-md text-center"
      >
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 200, damping: 14 }}
          className="w-20 h-20 rounded-full bg-[#16A34A]/10 border-2 border-[#16A34A]/30 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-[#16A34A]" />
        </motion.div>

        <h1 className="text-3xl font-bold text-[#0F172A] mb-3">Payment Successful!</h1>
        <p className="text-[#64748B] mb-2 text-lg">
          You're now enrolled in:
        </p>
        <p className="text-[#0284C7] font-semibold text-lg mb-6 px-4">
          {decodeURIComponent(courseTitle)}
        </p>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6 mb-6 text-left">
          <h3 className="font-semibold text-[#0F172A] mb-3 text-sm">What happens next?</h3>
          <ul className="space-y-3">
            {[
              { icon: "📧", text: "A confirmation email with your access link has been sent to you." },
              { icon: "🎓", text: "Log in to the learning portal to start your course immediately." },
              { icon: "📜", text: "Your CPD certificate will be available upon completion." },
            ].map(({ icon, text }, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#334155]">
                <span className="text-base shrink-0">{icon}</span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            size="lg"
            className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shadow-lg"
          >
            <Link to="/online-training">
              <GraduationCap className="w-4 h-4 mr-2" />
              Browse More Courses
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full">
            <Link to="/contact">
              <Download className="w-4 h-4 mr-2" />
              Contact Support
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
