import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { cn } from "@/lib/utils.ts";

const desktopNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Companionship Care", href: "/companion" },
  { label: "Consulting", href: "/consulting" },
  { label: "Insights", href: "/insights" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

const trainingDropdownItems = [
  {
    label: "Healthcare Training",
    href: "/training",
    desc: "CQC-compliant classroom & placement",
  },
  {
    label: "Online Training",
    href: "/online-training",
    desc: "40+ accredited courses from £25",
  },
];

const mobileNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Companionship Care", href: "/companion" },
  { label: "Consulting", href: "/consulting" },
  { label: "Insights", href: "/insights" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

function mobileLinkClass(active: boolean) {
  return cn(
    "block px-4 py-3 text-sm font-medium rounded-lg transition-all",
    active ? "text-[#0284C7] bg-white/10" : "text-white/80 hover:text-white hover:bg-white/10",
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isTrainingActive =
    location.pathname === "/training" || location.pathname === "/online-training";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#0F172A]/98 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-[#0F172A]"
        )}
      >
        {/* Top trust bar — large screens only; it wraps on tablets and breaks the header height */}
        <div className="bg-[#005EB8] py-1.5 px-4 text-center text-xs text-white/90 hidden lg:flex items-center justify-center gap-6 whitespace-nowrap">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            CQC-Aligned Services
          </span>
          <span>|</span>
          <span>DBS-Checked Professionals</span>
          <span>|</span>
          <span>Fully Insured Caregivers</span>
          <span>|</span>
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            Urgent Care Line: +44 7762 945686
          </span>
        </div>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src="https://hercules-cdn.com/file_jczmhPaJOuVLqXYXncCFFZB1"
                alt="Awesome4Care - Empowering Care. Elevating Lives."
                className="h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {desktopNavLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
                    location.pathname === link.href
                      ? "text-[#0284C7] bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {/* Training dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 cursor-pointer",
                    isTrainingActive
                      ? "text-[#0284C7] bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  Training
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-1 w-64 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl shadow-black/40 overflow-hidden"
                    >
                      {trainingDropdownItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className={cn(
                            "flex flex-col px-4 py-3 transition-all duration-150 hover:bg-white/10",
                            location.pathname === item.href && "bg-white/10"
                          )}
                        >
                          <span
                            className={cn(
                              "text-sm font-semibold",
                              location.pathname === item.href
                                ? "text-[#0284C7]"
                                : "text-white"
                            )}
                          >
                            {item.label}
                          </span>
                          <span className="text-xs text-white/50 mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {desktopNavLinks.slice(2).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
                    location.pathname === link.href
                      ? "text-[#0284C7] bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                asChild
                size="sm"
                className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold shadow-lg shadow-blue-900/30"
              >
                <Link to="/contact">Book a Consultation</Link>
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden text-white/80 hover:text-white p-2 cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 max-h-[calc(100svh-4rem)] overflow-y-auto bg-[#0F172A] border-t border-white/10 shadow-2xl lg:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {mobileNavLinks.slice(0, 2).map((link) => (
                <Link key={link.href} to={link.href} className={mobileLinkClass(location.pathname === link.href)}>
                  {link.label}
                </Link>
              ))}
              {/* Training links grouped under one heading, mirroring the desktop dropdown */}
              <div className="rounded-lg border border-white/10 bg-white/[0.03] py-1">
                <span className="block px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-widest text-white/40">
                  Training
                </span>
                {trainingDropdownItems.map((item) => (
                  <Link key={item.href} to={item.href} className={mobileLinkClass(location.pathname === item.href)}>
                    {item.label}
                    <span className="block text-xs font-normal text-white/45">{item.desc}</span>
                  </Link>
                ))}
              </div>
              {mobileNavLinks.slice(2).map((link) => (
                <Link key={link.href} to={link.href} className={mobileLinkClass(location.pathname === link.href)}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1">
                <Button
                  asChild
                  className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
                >
                  <Link to="/contact">Book a Consultation</Link>
                </Button>
              </div>
              <div className="flex items-center justify-center gap-2 text-white/50 text-xs py-2">
                <Phone className="w-3 h-3" />
                Urgent Care Line: +44 7762 945686
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
