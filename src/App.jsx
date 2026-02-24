import { useState } from "react";
import {
  Bot,
  ArrowRight,
  MessageCircle,
  Zap,
  Link as LinkIcon,
  Fingerprint,
  MessageSquare,
  Send,
  Code2,
  Briefcase,
  GraduationCap,
  Users,
  ShieldCheck,
  Lock,
  Database,
  Check,
  X,
  PlayCircle,
  ChevronRight,
  AlertTriangle,
  Copyright,
} from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import SiteHeader from "./components/SiteHeader.jsx";

function App() {
  const [inputValue, setInputValue] = useState("show me a quick example");

  const metricItems = [
    { label: "Avg Response", value: "48ms" },
    { label: "Languages", value: "32+" },
    { label: "Integrations", value: "100+" },
    { label: "Private Processing", value: "100%" },
  ];

  const featureItems = [
    { icon: Zap, title: "lightning fast", desc: "inference under 50ms, even on mobile. no cloud delay." },
    { icon: LinkIcon, title: "100+ integrations", desc: "slack, notion, gmail, calendar - nexus fits right in." },
    { icon: Fingerprint, title: "private by design", desc: "on-device processing. your data stays yours." },
    { icon: MessageSquare, title: "voice & text", desc: "natural conversations with low-latency voice mode." },
  ];

  const howItWorks = [
    { title: "connect your tools", desc: "Link calendars, docs, repos, and chat apps in a few clicks." },
    { title: "ask naturally", desc: "Use text or voice prompts, just like talking to a teammate." },
    { title: "get instant results", desc: "Receive context-aware answers, actions, and suggestions in seconds." },
  ];

  const useCases = [
    { icon: Code2, title: "developers", desc: "debug issues, generate code, and manage repos." },
    { icon: Briefcase, title: "founders", desc: "summarize meetings, draft emails, and prioritize execution." },
    { icon: GraduationCap, title: "students", desc: "research faster and get concept explanations instantly." },
    { icon: Users, title: "teams", desc: "automate workflows and share context across departments." },
  ];

  const testimonials = [
    { quote: "Nexus replaced three disconnected tools in one week.", author: "Maya R.", role: "Operations Lead" },
    { quote: "Local speed is unreal. We draft and ship much faster now.", author: "Chris T.", role: "Engineering Manager" },
    { quote: "It feels like an assistant that actually knows our business.", author: "Anita K.", role: "Startup Founder" },
  ];

  const faqItems = [
    { q: "Is Nexus free?", a: "Yes. Start with a free plan and upgrade when you need higher limits." },
    { q: "How is my data stored?", a: "Conversations are encrypted, and local processing is available by default." },
    { q: "Can I use it offline?", a: "Yes. Core features run locally with optional cloud enhancements." },
    { q: "How is this different from ChatGPT?", a: "Nexus focuses on persistent context, local speed, and app automation." },
    { q: "What integrations are supported?", a: "100+ integrations including Slack, Notion, Gmail, and Calendar." },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter']">
      <div className="w-full min-h-screen bg-white/75 backdrop-blur-[16px] border border-white/20 p-8 md:p-12 transition-all">
        <div className="w-full mx-auto">
          <SiteHeader />

          <section className="flex flex-wrap gap-14 items-center my-20">
            <div className="flex-1 min-w-[420px]">
              <div className="bg-[#e5eeff] w-fit px-6 py-2.5 rounded-full text-base font-semibold text-[#103b78] border border-[#b7ceff] mb-8 backdrop-blur">
                <Zap className="inline w-3.5 h-3.5 mr-1.5" />
                introducing nexus 2.0 - context aware
              </div>

              <h1 className="font-['Poppins'] font-bold text-5xl md:text-7xl leading-tight bg-gradient-to-br from-[#0b2447] to-[#284d8a] bg-clip-text text-transparent mb-6">
                your AI partner,<br />always in sync
              </h1>

              <p className="text-xl text-[#2c3f64] max-w-[620px] mb-10">
                speak, type, or think - Nexus blends into your workflow. powered by lightweight models that run anywhere.
              </p>

              <div className="flex gap-4 flex-wrap">
                <button className="bg-[#0d2e5c] text-white border border-[#3865b0] px-10 py-[18px] rounded-full font-semibold text-lg shadow-lg shadow-[#122f5f]/50 hover:bg-[#1a3d77] hover:-translate-y-1 transition flex items-center gap-2">
                  build your AI assistant in 60 seconds <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-transparent border-2 border-[#2e4d88] text-[#1d3970] px-10 py-[18px] rounded-full font-semibold text-lg hover:bg-[#1d3d82]/10 hover:border-[#183e79] hover:scale-105 transition flex items-center gap-2 backdrop-blur">
                  <MessageCircle className="w-5 h-5" />
                  watch live demo
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-[460px] flex justify-center">
              <div className="relative bg-white/80 backdrop-blur-md rounded-[48px] p-8 shadow-2xl shadow-[#1b3155]/30 max-w-[520px] border border-white/80 w-full min-h-[620px] overflow-hidden">
                <div className="absolute right-6 top-6 bg-white/95 border border-[#b7ceff] rounded-full px-6 py-3 shadow-md flex items-center gap-2 text-[#153463] text-lg font-semibold">
                  <span className="inline-block w-2.5 h-2.5 bg-green-400 rounded-full"></span>
                  online - 2ms
                </div>

                <div className="flex justify-center mt-10">
                  <img
                    src="/avtar/Gemini_Generated_Image_1phzhv1phzhv1phz-transparent.png"
                    alt="Nexus assistant avatar"
                    className="w-[420px] max-w-full h-auto object-contain drop-shadow-[0_22px_35px_rgba(13,40,92,0.35)]"
                  />
                </div>

                <div className="absolute left-6 bottom-6 bg-white/95 rounded-3xl p-5 shadow-lg border border-[#d8e5ff] max-w-[320px]">
                  <p className="text-[#173662] text-xl leading-tight">
                    <Bot className="inline w-5 h-5 mr-1.5" />
                    Hey! How can I help you today?
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
            {metricItems.map((metric) => (
              <div key={metric.label} className="bg-white/75 rounded-2xl border border-[#c8dbff] p-5 text-center shadow-sm">
                <p className="text-2xl md:text-3xl font-['Poppins'] font-bold text-[#14315f]">{metric.value}</p>
                <p className="text-[#46618f] text-sm mt-1">{metric.label}</p>
              </div>
            ))}
          </section>

          <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] my-12">
            built for the way you work
          </h2>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-8">
            {featureItems.map((feature) => (
              <div
                key={feature.title}
                className="bg-white/70 backdrop-blur p-8 rounded-3xl border border-[#bcd0f8] hover:bg-white/90 hover:border-[#89a9e8] hover:scale-105 transition text-center group shadow-[0_8px_20px_rgba(28,60,120,0.08)]"
              >
                <feature.icon className="w-10 h-10 text-[#1d3e78] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-[#2b3f60]">{feature.desc}</p>
              </div>
            ))}
          </section>

          <section className="my-20">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-10">how nexus works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {howItWorks.map((step, idx) => (
                <div key={step.title} className="relative bg-white/75 border border-[#c8dbff] rounded-3xl p-7 shadow-sm">
                  <p className="text-sm font-semibold text-[#1f4d95] mb-3">step {idx + 1}</p>
                  <h3 className="font-['Poppins'] text-2xl font-semibold text-[#14315f] mb-2">{step.title}</h3>
                  <p className="text-[#405b88]">{step.desc}</p>
                  {idx < 2 && <ChevronRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-[#7ca2e4] w-7 h-7" />}
                </div>
              ))}
            </div>
          </section>

          <section className="my-20">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-10">who is nexus for?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase) => (
                <div key={useCase.title} className="bg-white/80 border border-[#c8dbff] rounded-3xl p-6 shadow-sm">
                  <useCase.icon className="w-8 h-8 text-[#21529b] mb-3" />
                  <h3 className="font-['Poppins'] text-xl font-semibold text-[#13305d] mb-2">{useCase.title}</h3>
                  <p className="text-[#415d89]">{useCase.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="my-20 bg-white/80 border border-[#c8dbff] rounded-[2.5rem] p-8 md:p-10">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-8">social proof</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {testimonials.map((t) => (
                <blockquote key={t.author} className="bg-[#f5f9ff] border border-[#d7e6ff] rounded-3xl p-6">
                  <p className="text-[#213f6f] mb-4">"{t.quote}"</p>
                  <footer className="text-sm text-[#4d6690]">
                    <strong>{t.author}</strong> - {t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["10,000+ conversations", "used in 15 countries", "<50ms response time"].map((stat) => (
                <span key={stat} className="px-4 py-2 rounded-full bg-[#e9f2ff] border border-[#c6dcff] font-semibold text-sm text-[#274678]">
                  {stat}
                </span>
              ))}
            </div>
          </section>

          <section className="my-20">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-8">enterprise-grade privacy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: ShieldCheck, text: "on-device processing" },
                { icon: Database, text: "no data selling" },
                { icon: Lock, text: "encrypted conversations" },
                { icon: Fingerprint, text: "gdpr compliant" },
              ].map((item) => (
                <div key={item.text} className="bg-white/80 border border-[#c8dbff] rounded-3xl p-6 text-center">
                  <item.icon className="w-8 h-8 mx-auto mb-3 text-[#20519a]" />
                  <p className="text-[#1f3e6f] font-semibold">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="my-20 bg-white/80 border border-[#c8dbff] rounded-[2.5rem] p-8 md:p-10">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-8">comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="text-[#244775]">
                    <th className="py-3">feature</th>
                    <th className="py-3">nexus</th>
                    <th className="py-3">chatgpt</th>
                    <th className="py-3">claude</th>
                  </tr>
                </thead>
                <tbody className="text-[#2f4f7f]">
                  <tr className="border-t border-[#d7e6ff]">
                    <td className="py-4 font-semibold">runs locally</td>
                    <td className="py-4"><Check className="text-green-600" /></td>
                    <td className="py-4"><X className="text-red-500" /></td>
                    <td className="py-4"><X className="text-red-500" /></td>
                  </tr>
                  <tr className="border-t border-[#d7e6ff]">
                    <td className="py-4 font-semibold">persistent memory</td>
                    <td className="py-4"><Check className="text-green-600" /></td>
                    <td className="py-4"><AlertTriangle className="text-amber-500" /></td>
                    <td className="py-4"><AlertTriangle className="text-amber-500" /></td>
                  </tr>
                  <tr className="border-t border-[#d7e6ff]">
                    <td className="py-4 font-semibold">100+ integrations</td>
                    <td className="py-4"><Check className="text-green-600" /></td>
                    <td className="py-4"><X className="text-red-500" /></td>
                    <td className="py-4"><X className="text-red-500" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="my-20">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-8">product demo</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/80 border border-[#c8dbff] rounded-3xl p-6 md:p-8 shadow-sm">
                <p className="text-[#46618f] mb-3">30-second product walkthrough</p>
                <div className="h-64 rounded-2xl bg-gradient-to-br from-[#123d7a] to-[#2a5ea8] flex items-center justify-center text-white">
                  <button className="bg-white/20 hover:bg-white/30 transition rounded-full px-6 py-3 flex items-center gap-2">
                    <PlayCircle className="w-6 h-6" />
                    play demo
                  </button>
                </div>
              </div>
              <div className="bg-white/80 border border-[#c8dbff] rounded-3xl p-6 md:p-8 shadow-sm">
                <p className="text-[#46618f] mb-4">sample workflow</p>
                <div className="space-y-3">
                  {["connect github + notion", "ask: summarize sprint blockers", "nexus drafts action plan"].map((item) => (
                    <div key={item} className="bg-[#edf4ff] border border-[#d1e1ff] rounded-xl px-4 py-3 text-[#244775]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white/80 backdrop-blur-md rounded-[3rem] p-8 md:p-10 my-16 shadow-lg border border-white">
            <div className="flex gap-3 items-center mb-8">
              <MessageCircle className="w-8 h-8 text-[#274e8c]" />
              <h3 className="text-2xl md:text-3xl font-semibold text-[#102b4e]">chat with nexus</h3>
            </div>

            <div className="bg-[#f5f9ff] rounded-3xl p-6 shadow-inner">
              <div className="space-y-6">
                <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 bg-[#bac8f0] rounded-full flex items-center justify-center text-[#142d53] font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white rounded-3xl rounded-bl-lg p-4 max-w-[75%] shadow-sm border border-[#e9efff]">
                    hey! i'm nexus. ask me anything about the project, or just say hi.
                  </div>
                </div>

                <div className="flex gap-3 items-start flex-row-reverse">
                  <div className="w-10 h-10 bg-[#bac8f0] rounded-full flex items-center justify-center text-[#142d53] font-bold">
                    <span className="text-sm">U</span>
                  </div>
                  <div className="bg-[#1d3a72] text-white rounded-3xl rounded-tr-lg p-4 max-w-[75%] shadow-sm">
                    what can you do that other assistants can't?
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-10 h-10 bg-[#bac8f0] rounded-full flex items-center justify-center text-[#142d53] font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white rounded-3xl rounded-bl-lg p-4 max-w-[75%] shadow-sm border border-[#e9efff]">
                    i run locally, support 30+ languages, and i can control apps directly. plus my memory is persistent.
                  </div>
                </div>
              </div>

              <div className="flex mt-8 bg-white rounded-full p-1.5 border border-[#adc4f0]">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="ask me anything..."
                  className="flex-1 bg-transparent px-5 py-3 outline-none text-base"
                />
                <button className="bg-[#14315f] text-white w-14 h-14 rounded-full hover:bg-[#264882] transition flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#4b6190] mt-3">
                <Zap className="inline w-4 h-4 mr-1" />
                try typing - this is a live prototype
              </p>
            </div>
          </section>

          <section className="my-20">
            <h2 className="text-center font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#142844] mb-8">frequently asked questions</h2>
            <div className="max-w-[900px] mx-auto space-y-4">
              {faqItems.map((faq) => (
                <details key={faq.q} className="bg-white/80 border border-[#c8dbff] rounded-2xl p-5">
                  <summary className="cursor-pointer font-semibold text-[#1d3f72]">{faq.q}</summary>
                  <p className="mt-3 text-[#44608d]">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="my-20 bg-[#102b4e]/5 rounded-[3rem] p-8 md:p-10 border border-[#b7d0fd]">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl font-semibold text-[#102c52] mb-4">why we built nexus</h2>
            <p className="max-w-[900px] text-[#2f4672] text-lg">
              We built Nexus because AI tools felt disconnected from real workflows. Teams were copying context between chat, docs,
              and project tools all day. Nexus unifies that loop so your assistant can actually help you ship work.
            </p>
          </section>

          <section className="mt-16 text-center bg-[#102b4e]/8 rounded-[4rem] p-10 border border-[#b7d0fd]">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#102c52]">build your AI assistant in 60 seconds</h2>
            <p className="max-w-[620px] mx-auto my-4 text-[#2f4672] text-lg">
              Start free today and connect your workflow in minutes. no setup headache, no credit card required.
            </p>

            <button className="bg-[#0d2e5c] text-white border border-[#3865b0] px-10 py-[18px] rounded-full font-semibold text-lg shadow-lg shadow-[#122f5f]/40 hover:bg-[#1a3d77] transition">
              start free - no credit card required
            </button>

            <div className="flex gap-4 justify-center flex-wrap mt-8">
              {[
                { icon: FaApple, text: "app store" },
                { icon: FaGooglePlay, text: "google play" },
                { icon: TbWorldWww, text: "web app" },
              ].map((badge) => (
                <span
                  key={badge.text}
                  className="bg-[#0d2141] text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2.5 text-lg"
                >
                  <badge.icon className="w-5 h-5 shrink-0" />
                  {badge.text}
                </span>
              ))}
            </div>

            <hr className="my-8 border-0 h-px bg-gradient-to-r from-transparent via-[#b1c8fa] to-transparent" />

            <div className="text-[#3f5580] text-sm flex items-center justify-center gap-1">
              <Copyright className="w-4 h-4" />
              2025 nexus.ai - thoughtful assistance, built with care
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
