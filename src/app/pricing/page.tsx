const tiers = [
  {
    name: "Explorer",
    price: "Free",
    period: "",
    desc: "Get started with basic bond analytics",
    features: [
      "Basic Treasury yield tracking",
      "Daily macro news feed",
      "Bond calculator",
      "5 screener searches/day",
      "Current yield curve view",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Optimizer",
    price: "$1",
    period: "/mo",
    desc: "Smart tools for income-focused investors",
    popular: true,
    features: [
      "Everything in Explorer",
      "Automated ladder builder",
      "Delayed TRACE pricing",
      "Cash-flow calendar",
      "Unlimited screener searches",
      "Portfolio tracking (up to 50 bonds)",
      "Email alerts for maturity dates",
    ],
    cta: "Start Optimizing",
    featured: true,
  },
  {
    name: "Quant",
    price: "$5",
    period: "/mo",
    desc: "Full analytics suite for serious investors",
    features: [
      "Everything in Optimizer",
      "Full risk metrics (duration, convexity, VaR)",
      "What-if rate scenario simulator",
      "ETF vs bonds comparison tool",
      "Portfolio export (CSV, PDF)",
      "Real-time TRACE pricing",
      "Unlimited portfolios",
      "API access",
      "Priority support",
    ],
    cta: "Go Quant",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <div className="relative">
      {/* Glow orbs */}
      <div className="glow-orb w-96 h-96 bg-[#8b5cf6] top-0 left-1/2 -translate-x-1/2" />

      <div className="py-16 text-center relative">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Simple, <span className="gradient-text">Transparent</span> Pricing
        </h1>
        <p className="text-lg text-[#94a3b8] mt-4 max-w-2xl mx-auto">
          Bond analytics shouldn&apos;t cost a Bloomberg terminal. Start free, upgrade when ready.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto py-8">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`card flex flex-col relative ${
              tier.featured
                ? "card-featured scale-105"
                : ""
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white text-xs px-4 py-1 rounded-full font-medium uppercase tracking-wider">
                Most Popular
              </span>
            )}
            <h3 className="text-xl font-bold text-white">{tier.name}</h3>
            <div className="mt-4 mb-2">
              <span className="stat-number">{tier.price}</span>
              <span className="text-[#94a3b8] text-lg">{tier.period}</span>
            </div>
            <p className="text-sm text-[#94a3b8] mb-8">{tier.desc}</p>
            <ul className="space-y-3 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/80">
                  <span className="text-[#14b8a6] mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`mt-8 w-full py-3 rounded-full font-medium text-sm transition-all ${
                tier.featured
                  ? "bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white hover:opacity-90"
                  : "border border-white/10 text-white hover:bg-white/5"
              }`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-[#94a3b8] py-8">
        <p>All plans include SSL encryption and data privacy protection. Cancel anytime.</p>
      </div>
    </div>
  );
}
