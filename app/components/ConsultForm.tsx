"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, TrendingUp, Clock } from "lucide-react";

export default function ConsultForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="consult" className="py-24 bg-[#0b1426]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Free Consultation</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Start Building Wealth Today</h2>
          <p className="text-amber-200/60 text-lg max-w-xl mx-auto">Book your free 45-minute financial planning consultation. No obligation, no pressure — just honest, expert guidance on your financial future.</p>
        </motion.div>
        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }} className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <p className="text-amber-300/60 text-xs font-bold uppercase tracking-widest mb-4">Contact Us</p>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Call Us", value: "+91 22 1234 5678", href: "tel:+912212345678" },
                  { icon: Mail, label: "Email Us", value: "hello@wealthwise.in", href: "mailto:hello@wealthwise.in" },
                  { icon: MapPin, label: "Office", value: "204, Linking Road, Bandra West, Mumbai 400050", href: null },
                  { icon: Clock, label: "Office Hours", value: "Mon–Sat 9am–7pm · Video calls available pan-India", href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-amber-300/50 text-xs font-bold uppercase tracking-wide">{label}</p>
                      {href
                        ? <a href={href} className="text-white font-medium text-sm hover:text-amber-300 transition-colors">{value}</a>
                        : <p className="text-white font-medium text-sm">{value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5">
              <TrendingUp className="w-5 h-5 text-amber-400 mb-3" />
              <p className="text-white font-bold text-sm mb-1">Free 45-Min Consultation</p>
              <p className="text-amber-200/50 text-xs leading-relaxed">A complete overview of your current financial situation and a personalised roadmap — completely free, no strings attached.</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <p className="text-amber-200/50 text-xs font-bold uppercase tracking-widest mb-2">Regulated By</p>
              <div className="flex flex-wrap gap-2">
                {["SEBI RIA", "AMFI ARN", "NISM Certified", "IRDA Licensed", "BSE StAR MF"].map((t) => (
                  <span key={t} className="text-[11px] font-bold bg-white/8 border border-white/10 text-amber-200/70 px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }} className="lg:col-span-3">
            {sent ? (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-white font-black text-2xl" style={{ fontFamily: "var(--font-display)" }}>Request Received!</h3>
                <p className="text-amber-200/60 text-sm max-w-xs">We will call you within 24 hours to schedule your free consultation. Your financial journey starts now.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 border border-white/8 rounded-3xl p-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Full Name</label>
                    <input type="text" placeholder="e.g. Rajesh Agarwal" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Email Address</label>
                  <input type="email" placeholder="your@email.com" required
                    className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 transition-colors" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">City</label>
                    <input type="text" placeholder="e.g. Mumbai, Pune, Dubai"
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Monthly Income Range</label>
                    <select className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-colors">
                      <option value="" className="bg-[#0b1426]">Select range</option>
                      {["Under ₹50,000", "₹50,000–₹1L", "₹1L–₹2L", "₹2L–₹5L", "₹5L+", "Prefer not to say"].map((o) => (
                        <option key={o} value={o} className="bg-[#0b1426]">{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Primary Financial Goal</label>
                  <select className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-colors">
                    <option value="" className="bg-[#0b1426]">Select a goal</option>
                    {["Start SIP / Mutual Fund investing", "Portfolio review & optimisation", "Retirement planning", "Children's education fund", "Home purchase planning", "Tax saving (ELSS)", "NRI investment planning", "General wealth building"].map((o) => (
                      <option key={o} value={o} className="bg-[#0b1426]">{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-amber-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Anything else you want to discuss?</label>
                  <textarea rows={3} placeholder="Share any specific concerns, existing investments, or questions..."
                    className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-amber-500/50 transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-xl shadow-amber-600/25 hover:-translate-y-0.5">
                  <Send className="w-4 h-4" /> Book My Free Consultation
                </button>
                <p className="text-center text-amber-200/30 text-xs">100% free · No commitment · We call within 24 hours</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
