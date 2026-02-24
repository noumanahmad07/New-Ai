import { Check, CheckCircle2, CreditCard, Lock, ShieldCheck } from "lucide-react";
import SiteHeader from "../components/SiteHeader.jsx";

function PricingPage() {
  const plans = [
    {
      title: "Free",
      price: "$0",
      billing: "/ month",
      billingNote: "Billed monthly",
      description: "Perfect for getting started with real daily usage.",
      cta: "start free",
      featured: false,
      features: [
        "50 prompts per day (perfect for light use)",
        "Basic assistant memory",
        "Web + mobile access",
        "Community support",
        "Access to core models",
      ],
    },
    {
      title: "Pro",
      price: "$19",
      billing: "/ month",
      billingNote: "Billed monthly",
      description: "Best for professionals who want speed, depth, and automation.",
      cta: "choose pro",
      featured: true,
      features: [
        "Unlimited prompts",
        "Priority model access (faster + smarter models)",
        "100+ integrations",
        "Advanced memory",
        "Email support",
        "Voice mode included",
        "Early access to new features",
      ],
    },
    {
      title: "Team",
      price: "$49",
      billing: "/ user / month",
      billingNote: "Billed monthly",
      description: "Enterprise-ready controls and collaboration at team scale.",
      cta: "contact sales",
      featured: false,
      features: [
        "Shared workspaces",
        "Role-based access control",
        "Usage analytics dashboard",
        "Admin panel",
        "Priority support",
        "Centralized billing",
      ],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter']">
      <div className="w-full min-h-screen bg-white/75 backdrop-blur-[16px] border border-white/20 p-8 md:p-12 transition-all">
        <div className="w-full mx-auto">
          <SiteHeader />

          <section className="max-w-[980px] mx-auto text-center mb-16">
            <p className="inline-flex items-center px-5 py-2 rounded-full bg-[#e8f0ff] text-[#1b3f7c] font-semibold border border-[#c5d9ff] mb-6">
              pricing plans
            </p>
            <h1 className="font-['Poppins'] text-4xl md:text-6xl font-bold text-[#112b52] mb-4">Simple Pricing. Powerful AI.</h1>
            <p className="text-[#35507d] text-lg md:text-xl max-w-[760px] mx-auto">
              No hidden fees. Upgrade anytime. Cancel anytime.
            </p>
          </section>

          <section className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
            {plans.map((plan) => (
              <article
                key={plan.title}
                className={`rounded-3xl p-7 border shadow-[0_12px_30px_rgba(18,48,95,0.10)] ${
                  plan.featured ? "bg-[#0f2e5b] text-white border-[#345f9f] scale-[1.02]" : "bg-white/80 border-[#c8dbff] text-[#17335e]"
                }`}
              >
                <div className="mb-6">
                  {plan.featured && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide bg-[#f3d88a] text-[#3f2c00] px-3 py-1 rounded-full mb-3">
                      ⭐ Most Popular
                    </span>
                  )}
                  <h2 className="font-['Poppins'] text-2xl font-semibold mb-2">{plan.title}</h2>
                  <p className={`${plan.featured ? "text-[#d7e5ff]" : "text-[#4a6592]"}`}>{plan.description}</p>
                </div>

                <div className="mb-7">
                  <span className="font-['Poppins'] text-5xl font-bold">{plan.price}</span>
                  <span className={`text-base ml-2 ${plan.featured ? "text-[#d7e5ff]" : "text-[#5b7299]"}`}>{plan.billing}</span>
                  <p className={`text-sm mt-2 ${plan.featured ? "text-[#c7d9ff]" : "text-[#6882ad]"}`}>{plan.billingNote}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.featured ? "text-[#8de2a8]" : "text-[#2f6ccf]"}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`w-full py-3.5 rounded-2xl font-semibold transition ${
                    plan.featured
                      ? "bg-white text-[#0f2e5b] hover:bg-[#eaf2ff]"
                      : "bg-[#0d2e5c] text-white hover:bg-[#1a3d77]"
                  }`}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </section>

          <section className="max-w-[1200px] mx-auto bg-white/80 border border-[#c8dbff] rounded-[2rem] p-6 md:p-8 mb-12">
            <h3 className="font-['Poppins'] text-2xl md:text-3xl font-semibold text-[#13315d] mb-4">compare plans</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="text-[#244775]">
                    <th className="py-3">feature</th>
                    <th className="py-3">free</th>
                    <th className="py-3">pro</th>
                    <th className="py-3">team</th>
                  </tr>
                </thead>
                <tbody className="text-[#2f4f7f]">
                  {[
                    ["Prompts/day", "50", "Unlimited", "Unlimited"],
                    ["Memory", "Basic", "Advanced", "Workspace"],
                    ["Integrations", "Limited", "100+", "100+"],
                    ["Collaboration", "No", "No", "Yes"],
                    ["Admin controls", "No", "No", "Yes"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-[#d7e6ff]">
                      <td className="py-3 font-semibold">{row[0]}</td>
                      <td className="py-3">{row[1]}</td>
                      <td className="py-3">{row[2]}</td>
                      <td className="py-3">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-7 mb-12">
            <div className="bg-white/80 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7">
              <h3 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-4">pricing FAQ</h3>
              <div className="space-y-3">
                {[
                  { q: "Can I cancel anytime?", a: "Yes. There are no long-term contracts on monthly plans." },
                  { q: "What happens if I exceed limits?", a: "You can upgrade instantly or wait for limits to reset." },
                  { q: "Do you offer refunds?", a: "If billed incorrectly, contact support and we resolve it quickly." },
                  { q: "Is there a student discount?", a: "Yes. Student and education discounts are available on request." },
                  { q: "What payment methods do you accept?", a: "Major credit/debit cards and secure online billing methods." },
                ].map((faq) => (
                  <details key={faq.q} className="bg-[#f4f8ff] border border-[#d3e3ff] rounded-xl p-4">
                    <summary className="cursor-pointer font-semibold text-[#1f467d]">{faq.q}</summary>
                    <p className="mt-2 text-[#476590]">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="bg-white/80 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7">
              <h3 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-4">trust & security</h3>
              <ul className="space-y-3 text-[#35527f]">
                {[
                  { icon: CreditCard, text: "Secure payments" },
                  { icon: Lock, text: "256-bit encryption" },
                  { icon: Check, text: "No long-term contracts" },
                  { icon: ShieldCheck, text: "Used by teams worldwide" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-[#2d6fd3]" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PricingPage;
