"use client";
import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

const team = [
  {
    name: "Rahul Mehta",
    role: "Founder & Chief Financial Advisor",
    initials: "RM",
    gradient: "from-amber-400 to-amber-600",
    bio: "MBA (Finance) IIM-Ahmedabad. 15 years in wealth management, previously at HDFC AMC and ICICI Securities. SEBI-registered RIA. Specialist in equity portfolios and retirement planning for HNIs.",
    certs: ["SEBI RIA", "NISM V-A", "CFA Level 2", "AMFI ARN"],
  },
  {
    name: "Priya Sharma",
    role: "Senior Financial Advisor",
    initials: "PS",
    gradient: "from-blue-400 to-blue-600",
    bio: "CA (ICAI) + CFP certified. Expert in tax-efficient investing, ELSS strategies, and comprehensive financial planning. 10 years of experience helping salaried professionals build lasting wealth.",
    certs: ["CA (ICAI)", "CFP Certified", "NISM X-A", "AMFI ARN"],
  },
  {
    name: "Sameer Patel",
    role: "NRI & Global Investment Advisor",
    initials: "SP",
    gradient: "from-green-400 to-emerald-600",
    bio: "MBA (Finance) ISB + CIMA (UK). Specialises in cross-border investment planning for NRIs, FEMA compliance, NRE/NRO account strategies, and dual-country tax optimisation.",
    certs: ["CIMA (UK)", "NISM V-A", "FEMA Specialist", "AMFI ARN"],
  },
  {
    name: "Ananya Joshi",
    role: "Retirement & Insurance Specialist",
    initials: "AJ",
    gradient: "from-purple-400 to-purple-600",
    bio: "Post-graduate in Financial Planning + NPS Advisor certification. Helps clients in their 30s–50s build robust retirement corpus through NPS, EPF optimisation, and systematic withdrawal planning.",
    certs: ["NPS Advisor Cert.", "IRDA Licensed", "NISM V-A", "AMFI ARN"],
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-amber-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-100 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Advisors</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Your Wealth Experts</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Qualified, SEBI-registered, and genuinely passionate about helping you build wealth. Every advisor on our team has skin in the game — they invest the same way they advise.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role, initials, gradient, bio, certs }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white border border-amber-200 rounded-3xl p-6 flex flex-col gap-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl font-black shadow-lg`} style={{ fontFamily: "var(--font-display)" }}>
                {initials}
              </div>
              <div>
                <h3 className="text-slate-900 font-black text-base" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                <p className="text-amber-600 text-xs font-bold mt-0.5">{role}</p>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed flex-1">{bio}</p>
              <div>
                <p className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2"><Award className="w-3 h-3" /> Certifications</p>
                <div className="flex flex-wrap gap-1">
                  {certs.map((c) => <span key={c} className="text-[10px] font-bold bg-amber-50 border border-amber-200 text-amber-700 px-2 py-0.5 rounded-full">{c}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
