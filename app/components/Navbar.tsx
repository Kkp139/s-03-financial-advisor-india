"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Phone, Menu, X, ChevronRight, MessageCircle } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0b1426]/96 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center shadow-lg shadow-amber-600/30">
              <TrendingUp className="w-5 h-5 text-amber-100" />
            </div>
            <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
              WealthWise <span className="text-amber-300">Advisors</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="text-amber-100/80 hover:text-amber-300 text-sm font-medium transition-colors tracking-wide">{l.label}</a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+912212345678" className="flex items-center gap-1.5 text-amber-100/80 hover:text-amber-300 text-sm font-medium transition-colors">
              <Phone className="w-4 h-4" /> +91 22 1234 5678
            </a>
            <a href="#consult" className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-amber-600/30">
              Free Consultation <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0b1426]/98 backdrop-blur-md border-t border-white/8 overflow-hidden">
              <div className="px-5 py-4 space-y-3">
                {links.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block text-amber-100/80 hover:text-amber-300 text-sm font-medium py-1.5 transition-colors">{l.label}</a>)}
                <a href="tel:+912212345678" className="flex items-center gap-2 text-amber-100/80 text-sm font-medium py-1.5"><Phone className="w-4 h-4 text-amber-400" />+91 22 1234 5678</a>
                <a href="#consult" className="block bg-amber-600 text-white text-center px-4 py-3 rounded-xl text-sm font-bold mt-2">Book Free Consultation</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* WhatsApp Float */}
      <a href="https://wa.me/912212345678" target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-xl shadow-green-500/40 transition-all hover:-translate-y-1">
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </a>
    </>
  );
}
