import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { XCircle, ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-16 lg:pt-[92px] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        className="w-full max-w-md text-center"
      >
        <div className="w-20 h-20 rounded-full bg-[#FEE2E2] border-2 border-[#FECACA] flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-[#DC2626]" />
        </div>

        <h1 className="text-3xl font-bold text-[#0F172A] mb-3">Payment Cancelled</h1>
        <p className="text-[#64748B] mb-8 leading-relaxed">
          No charge has been made. You can return to the course catalogue and try again whenever you're ready.
        </p>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5 mb-6 text-left">
          <p className="text-sm font-semibold text-[#0F172A] mb-2">Need help?</p>
          <p className="text-sm text-[#64748B] mb-3">
            If you encountered a payment issue or would prefer to pay via bank transfer or invoice, our team is happy to assist.
          </p>
          <a
            href="tel:+447762945686"
            className="flex items-center gap-2 text-sm text-[#0284C7] font-medium hover:underline"
          >
            <Phone className="w-4 h-4" />
            +44 7762 945686
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            size="lg"
            className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
          >
            <Link to="/online-training">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full">
            <Link to="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
