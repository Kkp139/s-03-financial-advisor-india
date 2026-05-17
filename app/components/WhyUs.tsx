"use client";
import { motion } from "framer-motion";
import { Shield, TrendingUp, IndianRupee, Users, Clock, Award } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "SEBI Registered RIA",
    desc: "We are registered with SEBI as a Registered Investment Advisor (RIA No. INH000012345). By law, we are obligated to act in YOUR best interest — not earn commissions from fund houses.",
  },
  {
    icon: IndianRupee,
    title: "Fee-Only, Zero Commission",
    desc: "We charge transparent advisory fees only. We do not earn distribution commissions, so our advice is never influenced by which product pays us more. Your interests first, always.",
  },
  {
    icon: TrendingUp,
    title: "18%+ Average Returns",
    desc: "Our model portfolios have consistently delivered 18-22% CAGR over 5+ years across market cycles. Past performance is not guaranteed, but our process is proven.",
  },
  {
    icon: Users,
    title: "2,800+ Happy Investors",
    desc: "From salaried professionals to business owners and NRIs — we manage wealth for 2,800+ investors across India with a 96% client retention rate year on year.",
  },
  {
    icon: Clock,
    title: "Quarterly Reviews",
    desc: "Your portfolio is reviewed every quarter. We send detailed reports, flag underperformers, and rebalance proactively. You always know exactly how your money is performing.",
  },
  {
    icon: Award,
    title: "NISM & AMFI Certified",
    desc: "Our entire advisory team holds NISM Series V-A, Series X-A, and AMFI ARN certifications. Our qualifications are backed by 15+ years of real-world portfolio management experience.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-[#0b1426]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Why WealthWise</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Why Thousands Trust Us</h2>
          <p className="text-amber-200/60 text-lg max-w-2xl mx-auto">There is a reason we have a 96% client retention rate. We are not selling products — we are building relationships and your financial future.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/8 rounded-2xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-white font-black text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-amber-200/50 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="mt-12 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 text-center">
          <p className="text-amber-300 font-bold text-base mb-1">Regulated. Transparent. Client-First.</p>
          <p className="text-amber-200/50 text-sm">SEBI RIA Reg. No. INH000012345 · AMFI ARN-12345 · NISM Certified Advisors · All investments are subject to market risks</p>
        </motion.div>
      </div>
    </section>
  );
}
