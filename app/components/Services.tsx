"use client";
import { motion } from "framer-motion";
import { TrendingUp, PiggyBank, BarChart3, Shield, Home, BookOpen, RefreshCcw, Users } from "lucide-react";

const services = [
  {
    icon: PiggyBank,
    name: "SIP & Mutual Fund Planning",
    desc: "Customised SIP strategies starting from ₹500/month. We analyse your risk appetite, goals, and timeline to recommend the best-performing funds across equity, debt, and hybrid categories.",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
  },
  {
    icon: BarChart3,
    name: "Portfolio Management",
    desc: "Comprehensive management of your existing portfolio. We audit, rebalance, and optimise your investments for maximum risk-adjusted returns across mutual funds, stocks, and bonds.",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    icon: TrendingUp,
    name: "Goal-Based Financial Planning",
    desc: "Whether it is your child's education, a dream home, or early retirement — we map your goals to specific investment instruments and track progress with quarterly reviews.",
    color: "bg-green-50 border-green-200",
    iconColor: "text-green-600",
  },
  {
    icon: Shield,
    name: "Tax Planning & ELSS",
    desc: "Save up to ₹1.5 lakh under Section 80C through ELSS mutual funds that also deliver superior long-term returns. We integrate tax planning seamlessly with your wealth strategy.",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
  },
  {
    icon: Home,
    name: "Retirement & NPS Planning",
    desc: "National Pension Scheme (NPS) guidance, corpus building, and decumulation strategies. We help you calculate the corpus you need and design a path to get there.",
    color: "bg-rose-50 border-rose-200",
    iconColor: "text-rose-500",
  },
  {
    icon: RefreshCcw,
    name: "Insurance & Risk Coverage",
    desc: "Pure term life insurance and health insurance advice — never commission-driven. We ensure your wealth-building is protected from life's uncertainties before it begins.",
    color: "bg-teal-50 border-teal-200",
    iconColor: "text-teal-600",
  },
  {
    icon: BookOpen,
    name: "Wealth Review & Audit",
    desc: "One-time comprehensive audit of all your existing investments, insurance policies, and financial liabilities. Get a clear picture of where you stand and what needs to change.",
    color: "bg-indigo-50 border-indigo-200",
    iconColor: "text-indigo-600",
  },
  {
    icon: Users,
    name: "Corporate & Group Advisory",
    desc: "Employee wellness programs, corporate NPS, and group investment planning for businesses. Help your team build financial security with structured investment education workshops.",
    color: "bg-orange-50 border-orange-200",
    iconColor: "text-orange-600",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Services</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Complete Wealth Management</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">From your first SIP to a multi-crore portfolio — we provide SEBI-registered, fee-only advisory across all stages of your financial life.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, name, desc, color, iconColor }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" as const }}
              className={`border-2 rounded-2xl p-5 ${color}`}>
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <h3 className="text-slate-900 font-black text-sm mb-2" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
