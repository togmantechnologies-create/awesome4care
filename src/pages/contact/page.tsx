import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ChevronRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { ConvexError } from "convex/values";
import { useSeo } from "@/hooks/use-seo.ts";

function FadeIn({ children, delay = 0, direction = "up", className = "" }: { children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right" | "none"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const dirMap = { up: { y: 40, x: 0 }, left: { y: 0, x: -40 }, right: { y: 0, x: 40 }, none: { y: 0, x: 0 } };
  return (
    <motion.div ref={ref} initial={{ opacity: 0, ...dirMap[direction] }} animate={inView ? { opacity: 1, y: 0, x: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }} className={className}>
      {children}
    </motion.div>
  );
}

const enquiryTypes = [
  "Companionship Care Assessment",
  "Healthcare Training Enquiry",
  "Consulting & Advisory",
  "Workforce Solutions",
  "Public Speaking Booking",
  "General Enquiry",
];

export default function ContactPage() {
  useSeo({ title: "Contact Us", description: "Get in touch with Awesome4Care for companionship care, healthcare training enquiries, or consulting. We respond within 24 hours." });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", message: "" });
  const submitEnquiry = useMutation(api.enquiries.submit);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      await submitEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        enquiryType: form.type || undefined,
        message: form.message,
      });
      setSubmitted(true);
      toast.success("Your enquiry has been received. We'll be in touch within 24 hours.");
    } catch (err) {
      if (err instanceof ConvexError) {
        const data = err.data as { message?: string };
        toast.error(data.message ?? "Failed to send enquiry. Please try again.");
      } else {
        toast.error("Failed to send enquiry. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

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
            <span className="text-[#0284C7] text-sm">Contact Us</span>
          </motion.div>
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }} className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/30 rounded-full px-4 py-1.5 mb-5">
              <MessageSquare className="w-3.5 h-3.5 text-[#7DD3FC]" />
              <span className="text-[#7DD3FC] text-sm font-medium">We respond within 24 hours</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }} className="text-4xl sm:text-5xl font-bold text-white text-balance mb-4">
              Let's Start a <span className="text-[#0284C7]">Conversation</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-white/70 text-lg">
              Whether you need companionship care, workforce training, consulting, or just want to learn more — our team is ready to help.
            </motion.p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + INFO */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <FadeIn direction="left" className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Get in Touch</h2>
                <p className="text-[#64748B] text-sm leading-relaxed">Our team is available Monday–Friday 9am–5:30pm. For urgent care needs, call our 24-hour line.</p>
              </div>

              {[
                { icon: Phone, label: "Call Us", value: "+44 7762 945686", sub: "Available for enquiries", color: "bg-[#0284C7]" },
                { icon: Mail, label: "Email Us", value: "enquiries@awesome4care.com", sub: "We respond within 24 hours", color: "bg-[#0D9488]" },
                { icon: MapPin, label: "Location", value: "14 Edgecombe House, London, SE5 8HY", sub: "Serving clients nationwide", color: "bg-[#005EB8]" },
                { icon: Clock, label: "Office Hours", value: "Mon–Fri: 9am–5:30pm", sub: "Urgent care available 24/7", color: "bg-[#16A34A]" },
              ].map(({ icon: Icon, label, value, sub, color }) => (
                <div key={label} className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex gap-4 shadow-sm">
                  <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-[#94A3B8] uppercase tracking-widest mb-0.5">{label}</div>
                    <div className="font-semibold text-[#0F172A] text-sm">{value}</div>
                    <div className="text-xs text-[#64748B] mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}

              <div className="bg-[#0F172A] rounded-xl p-5">
                <h4 className="text-white font-semibold mb-3">Quick Enquiry Types</h4>
                <div className="flex flex-wrap gap-2">
                  {enquiryTypes.map((t) => (
                    <span key={t} className="text-xs bg-white/10 text-white/70 px-3 py-1.5 rounded-full border border-white/10 cursor-pointer hover:bg-[#0284C7]/30 hover:text-white transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn direction="right" delay={0.15} className="lg:col-span-2">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 lg:p-8 shadow-sm">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-[#16A34A]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Enquiry Received!</h3>
                    <p className="text-[#64748B] mb-6">Thank you for reaching out. A member of our team will contact you within 24 hours.</p>
                    <Button onClick={() => setSubmitted(false)} variant="secondary" className="bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A]">
                      Submit another enquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold text-[#0F172A] mb-1">Send Us a Message</h3>
                    <p className="text-[#64748B] text-sm mb-5">Fill in the form below and one of our team members will be in touch promptly.</p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#334155] mb-1.5">Full Name *</label>
                        <Input
                          placeholder="John Smith"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="border-[#E2E8F0] focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#334155] mb-1.5">Email Address *</label>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="border-[#E2E8F0] focus:border-[#0284C7]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#334155] mb-1.5">Phone Number</label>
                        <Input
                          placeholder="07700 900 000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="border-[#E2E8F0] focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#334155] mb-1.5">Enquiry Type</label>
                        <select
                          value={form.type}
                          onChange={(e) => setForm({ ...form, type: e.target.value })}
                          className="w-full border border-[#E2E8F0] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#0284C7] bg-white text-[#334155]"
                        >
                          <option value="">Select a service...</option>
                          {enquiryTypes.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">Message *</label>
                      <Textarea
                        placeholder="Tell us about your care needs, training requirements, or any questions you have..."
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="border-[#E2E8F0] focus:border-[#0284C7] resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                      <p className="text-xs text-[#94A3B8]">
                        By submitting this form you agree to our Privacy Policy. We'll never share your data.
                      </p>
                      <Button type="submit" disabled={loading} className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shrink-0 w-full sm:w-auto">
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </span>
                        ) : (
                          <>
                            <Send className="ml-2 w-4 h-4" />
                            Send Enquiry
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/447000000000?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20Awesome4Care%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5B] rounded-full flex items-center justify-center shadow-xl shadow-green-900/30 transition-all hover:scale-110 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
