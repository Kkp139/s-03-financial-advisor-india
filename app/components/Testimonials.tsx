"use client";
import { motion } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Agarwal",
    tag: "IT Professional, Pune · 4 years client",
    quote: "I was putting everything in FDs before WealthWise. Rahul showed me how to build a diversified SIP portfolio. My ₹15,000/month SIP has grown to a corpus I could not have imagined in FDs. Game-changer.",
    badge: "₹38L corpus from SIP",
    rating: 5,
    initials: "RA",
  },
  {
    name: "Neha & Vikram Malhotra",
    tag: "Dual-income family, Mumbai · 5 years clients",
    quote: "We came with zero knowledge and two salaries going into savings accounts. WealthWise built us a proper financial plan — house down payment, kids' education fund, and retirement corpus — all running simultaneously.",
    badge: "3 goals funded",
    rating: 5,
    initials: "NV",
  },
  {
    name: "Suresh Kumar (NRI, Dubai)",
    tag: "NRI Client, Dubai · 3 years client",
    quote: "Managing Indian investments from abroad was a nightmare until Sameer took over. FEMA compliance, NRE account optimisation, and a portfolio that earns far more than fixed deposits. Highly recommended for NRIs.",
    badge: "22% CAGR NRI portfolio",
    rating: 5,
    initials: "SK",
  },
  {
    name: "Dr. Kavita Rao",
    tag: "Doctor, Bangalore · 2 years client",
    quote: "As a doctor with high income but zero time for financial planning, I needed someone trustworthy. Priya handles everything — taxes, investments, insurance review. My net worth has grown 40% in 2 years.",
    badge: "40% net worth growth",
    rating: 5,
    initials: "KR",
  },
  {
    name: "Amit Shah",
    tag: "Business Owner, Ahmedabad · 6 years client",
    quote: "I have been with WealthWise for 6 years. They helped me separate business and personal wealth, set up a family trust, and build a retirement corpus. The fee-only model gives me complete confidence.",
    badge: "₹1.2Cr retirement corpus",
    rating: 5,
    initials: "AS",
  },
  {
    name: "Pooja Desai",
    tag: "Software Engineer, Hyderabad · 1 year client",
    quote: "Just started my financial journey at 26. WealthWise helped me understand SIPs, build an emergency fund, get proper term insurance, and start investing for retirement. Starting early changes everything.",
    badge: "Financial plan at 26",
    rating: 5,
    initials: "PD",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Client Stories</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Wealth Built. Lives Changed.</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">4.9 stars from 340+ Google reviews. Real results from real investors who trusted us with their financial future.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, tag, quote, badge, rating, initials }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-amber-50 border border-amber-100 rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <span className="flex items-center gap-1 text-[11px] font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3" /> {badge}
                </span>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-amber-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0" style={{ fontFamily: "var(--font-display)" }}>
                  {initials}
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">{name}</p>
                  <p className="text-slate-400 text-xs">{tag}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
