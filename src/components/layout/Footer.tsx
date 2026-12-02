import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { FacebookLogo, LinkedinLogo, InstagramLogo } from "@phosphor-icons/react";
import { NewsletterSignup } from "@/components/newsletter-signup.tsx";

const services = [
  { label: "Healthcare Training", href: "/training" },
  { label: "Online Training Courses", href: "/online-training" },
  { label: "Companionship Care", href: "/companion" },
  { label: "Healthcare Consulting", href: "/consulting" },
  { label: "Public Speaking", href: "/consulting" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Top CTA band */}
      <div className="bg-[#0284C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Ready to Transform Your Care?</h3>
            <p className="text-white/80 text-sm mt-1">Speak to our team today about training, companion care, or consulting.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              to="/contact"
              className="bg-white text-[#0284C7] hover:bg-white/90 font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:+447762945686"
              className="border border-white/30 hover:border-white text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
            >
              07762 945686
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <img
                src="https://hercules-cdn.com/file_jczmhPaJOuVLqXYXncCFFZB1"
                alt="Awesome4Care - Empowering Care. Elevating Lives."
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Empowering UK healthcare through compassionate companion services, accredited training, and expert consulting.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: FacebookLogo, label: "Facebook", href: "https://web.facebook.com/awesome4care" },
                { Icon: LinkedinLogo, label: "LinkedIn", href: "https://www.linkedin.com/company/awesome4care/" },
                { Icon: InstagramLogo, label: "Instagram", href: "https://www.instagram.com/awesome4careltd/" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0284C7] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <Link
                    to={s.href}
                    className="text-white/60 hover:text-[#0284C7] text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.label}>
                  <Link
                    to={c.href}
                    className="text-white/60 hover:text-[#0284C7] text-sm transition-colors"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {["CQC-Aligned", "DBS Checked", "Fully Insured"].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-1 bg-[#16A34A]/20 border border-[#16A34A]/30 text-[#4ADE80] text-xs rounded-full font-medium"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
                <a href="mailto:enquiries@awesome4care.com" className="text-white/60 text-sm hover:text-white/80 transition-colors">enquiries@awesome4care.com</a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">14 Edgecombe House, London, SE5 8HY</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-white/50 text-xs uppercase tracking-wide font-semibold">Call Us:</span>
                  <a href="tel:+2348023615518" className="text-white/60 text-sm hover:text-white/80 transition-colors">+234 802 361 5518</a>
                  <a href="tel:+447762945686" className="text-white/60 text-sm hover:text-white/80 transition-colors">+44 7762 945686</a>
                  <a href="tel:+447960249735" className="text-white/60 text-sm hover:text-white/80 transition-colors">+44 7960 249735</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust & Accreditation Bar */}
        <div className="border-t border-white/10 mt-12 pt-10 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            {/* ICO Badge - prominent */}
            <div className="flex flex-col items-start gap-2">
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-semibold">Data Protection Registered</span>
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-80 transition-opacity cursor-pointer"
                title="UK Information Commissioner's Office - Data Protection Registered"
              >
                <img
                  src="https://hercules-cdn.com/file_xauVW0hz1OHzEV4KdCobdKQM"
                  alt="ICO - Information Commissioner's Office Registered"
                  className="h-16 w-auto object-contain brightness-110"
                />
              </a>
            </div>
            {/* Newsletter */}
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-2">Get Healthcare Insights by Email</h4>
              <p className="text-white/50 text-sm mb-4">CQC updates, training tips, and workforce news. Unsubscribe anytime.</p>
              <NewsletterSignup source="footer" className="[&_input]:bg-white/10 [&_input]:border-white/20 [&_input]:text-white [&_input]:placeholder:text-white/40" />
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>© {year} Awesome4Care Ltd. All rights reserved. Registered in England {"&"} Wales. Powered {"&"} Secured by Togman Technologies Ltd.</p>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white/70 transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-white/70 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
