import { TrendingUp, Phone, Mail, MapPin, AtSign } from "lucide-react";

const links = {
  "Services": ["SIP & Mutual Funds", "Portfolio Management", "Goal-Based Planning", "Tax Planning & ELSS", "Retirement & NPS", "Insurance Advisory"],
  "Company": ["About Us", "Our Team", "Client Stories", "Blog & Insights", "Free Consultation", "Contact Us"],
  "Resources": ["SIP Calculator", "Retirement Calculator", "Tax Saving Guide", "Mutual Fund Basics", "Market Updates", "FAQ"],
};

export default function Footer() {
  return (
    <footer className="bg-[#070d1a] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center shadow-lg shadow-amber-600/30">
                <TrendingUp className="w-5 h-5 text-amber-100" />
              </div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
                WealthWise <span className="text-amber-300">Advisors</span>
              </span>
            </a>
            <p className="text-amber-200/50 text-sm leading-relaxed mb-6 max-w-xs">
              Mumbai&apos;s trusted SEBI-registered financial advisors. Fee-only, transparent, and always on your side.
            </p>
            <div className="space-y-3">
              <a href="tel:+912212345678" className="flex items-center gap-2.5 text-amber-200/60 hover:text-amber-300 transition-colors text-sm">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" /> +91 22 1234 5678
              </a>
              <a href="mailto:hello@wealthwise.in" className="flex items-center gap-2.5 text-amber-200/60 hover:text-amber-300 transition-colors text-sm">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" /> hello@wealthwise.in
              </a>
              <div className="flex items-center gap-2.5 text-amber-200/60 text-sm">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" /> 204, Linking Road, Bandra West, Mumbai 400050
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {[AtSign, Phone].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/8 hover:bg-amber-700/30 border border-white/10 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-amber-400" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-white font-black text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>{heading}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}><a href="#" className="text-amber-200/50 hover:text-amber-300 text-sm transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/8 pt-8 mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {["🏦 SEBI RIA No. INH000012345", "📊 AMFI ARN-12345", "✓ NISM Certified", "⭐ 4.9 · 340+ Reviews", "💰 Fee-Only Advisory"].map((item) => (
              <span key={item} className="text-xs font-bold text-amber-300/60 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">{item}</span>
            ))}
          </div>
        </div>
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-200/30">
          <p>© {new Date().getFullYear()} WealthWise Financial Advisors. SEBI RIA Registration No. INH000012345. Mutual fund investments are subject to market risks.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Disclaimer", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-amber-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
