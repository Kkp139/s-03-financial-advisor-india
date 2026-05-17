"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What is a SEBI Registered Investment Advisor (RIA) and why does it matter?",
    a: "A SEBI RIA is a financial advisor registered with the Securities and Exchange Board of India under the Investment Advisers Regulations 2013. Unlike distributors who earn commissions, RIAs are required by law to act as fiduciaries — meaning they must always act in your best interest. WealthWise is a SEBI RIA (Reg. No. INH000012345), so our advice is never influenced by commissions.",
  },
  {
    q: "How much does your advisory service cost?",
    a: "We charge a transparent, flat advisory fee — either a fixed annual fee (starting ₹12,000/year for basic planning) or a percentage of assets under advice (0.5-1% per annum for portfolio management). We do not earn any commissions from mutual fund houses or insurance companies. All fees are disclosed upfront and there are no hidden charges.",
  },
  {
    q: "What is the minimum investment amount to start?",
    a: "There is no minimum investment to start a financial planning engagement with us. For SIP investments, you can start from as low as ₹500/month. For portfolio management services, we typically work with clients investing ₹5 lakh or more. We encourage everyone to start early regardless of the amount.",
  },
  {
    q: "Do you manage NRI investments?",
    a: "Yes, Sameer Patel is our dedicated NRI specialist. We handle NRE/NRO account investments, FEMA compliance, repatriation planning, and cross-border tax optimisation for NRIs in UAE, USA, UK, Singapore, and Australia. We also assist with the LRS (Liberalised Remittance Scheme) for overseas investments.",
  },
  {
    q: "How are my investments protected? Is my money safe with you?",
    a: "Your money is never held by WealthWise. All investments are made directly in your name with SEBI-registered AMCs (Asset Management Companies) and registered with CAMS/Karvy. We have advisory authority only — no custody of your funds. Your holdings are visible directly on the AMC website and on BSE StAR MF platform at all times.",
  },
  {
    q: "What is your investment philosophy?",
    a: "We follow a goals-based, evidence-driven investment approach. We believe in long-term compounding through diversified equity mutual funds for wealth creation, debt funds for stability, and direct equity only for experienced investors. We do not recommend F&O, cryptocurrencies, or speculative instruments for wealth management.",
  },
  {
    q: "How often will I get updates on my portfolio?",
    a: "You receive a detailed quarterly performance report comparing your portfolio against relevant benchmarks. We also send monthly portfolio value updates, instant alerts on significant market events affecting your holdings, and an annual comprehensive financial review meeting (in-person or video call).",
  },
  {
    q: "Can I switch from my current advisor or bank relationship manager to WealthWise?",
    a: "Absolutely — and many clients do. We offer a free portfolio audit to show you exactly how your current investments are performing, what fees you are paying (explicit and hidden), and how we can improve your returns. Switching mutual funds to direct plans through us is also straightforward and we handle all the paperwork.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-amber-50">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-amber-100 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Investor Questions</h2>
          <p className="text-slate-500 text-lg">Everything you need to know before starting your wealth-building journey.</p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" as const }}
              className="bg-white border border-amber-200 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-slate-900 font-bold text-sm leading-snug">{q}</span>
                {open === i
                  ? <Minus className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  : <Plus className="w-4 h-4 text-amber-400 flex-shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" as const }}>
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-slate-400 text-xs mt-6">Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing.</p>
      </div>
    </section>
  );
}
