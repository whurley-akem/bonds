const tiers = [
  {
    name: "Explorer",
    price: "Free",
    period: "",
    desc: "Get started with basic bond analytics",
    color: "#94a3b8",
    features: [
      "Basic Treasury yield tracking",
      "Daily macro news feed",
      "Bond calculator",
      "5 screener searches/day",
      "Current yield curve view",
    ],
    cta: "Get Started",
  },
  {
    name: "Optimizer",
    price: "$1",
    period: "/mo",
    desc: "Smart tools for income-focused investors",
    color: "#3b82f6",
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
  },
  {
    name: "Quant",
    price: "$5",
    period: "/mo",
    desc: "Full analytics suite for serious investors",
    color: "#8b5cf6",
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
  },
];

export default function Pricing() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Simple, Transparent Pricing</h2>
        <p className="text-[#94a3b8] mt-2">Bond analytics shouldn&apos;t cost a Bloomberg terminal. Start free, upgrade when ready.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <div key={tier.name} className={`bg-[#1a1f2e] border rounded-xl p-6 flex flex-col relative ${tier.popular ? "border-[#3b82f6] scale-105" : "border-[#2a2f3e]"}`}>
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3b82f6] text-white text-xs px-3 py-1 rounded-full">Most Popular</span>
            )}
            <h3 className="text-xl font-bold" style={{ color: tier.color }}>{tier.name}</h3>
            <div className="mt-3 mb-2">
              <span className="text-4xl font-bold">{tier.price}</span>
              <span className="text-[#94a3b8]">{tier.period}</span>
            </div>
            <p className="text-sm text-[#94a3b8] mb-6">{tier.desc}</p>
            <ul className="space-y-3 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <span className="text-[#22c55e] mt-0.5">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full py-3 rounded-lg font-medium text-sm transition-colors"
              style={{ background: `${tier.color}20`, color: tier.color, border: `1px solid ${tier.color}40` }}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-[#94a3b8]">
        <p>All plans include SSL encryption and data privacy protection. Cancel anytime.</p>
      </div>
    </div>
  );
}
