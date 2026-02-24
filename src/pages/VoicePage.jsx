import { AudioLines, Globe2, Mic, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import SiteHeader from "../components/SiteHeader.jsx";

function VoicePage() {
  const cards = [
    {
      title: "Low Latency",
      icon: AudioLines,
      description: "Sub-50ms response time for seamless, interruption-free conversations.",
      bullets: ["No awkward pauses", "Real-time back-and-forth", "Feels like talking to a human"],
    },
    {
      title: "Multilingual Intelligence",
      icon: Globe2,
      description: "Switch between 30+ languages mid-conversation without breaking context.",
      bullets: ["Automatic language detection", "Accent-friendly recognition", "Context preserved across languages"],
    },
    {
      title: "Full Voice Control",
      icon: Mic,
      description: "Choose how Nexus listens - push-to-talk, wake-word, or manual activation - with complete privacy transparency.",
      bullets: ["On-device signal processing", "Mic activity indicators", "Instant mute"],
    },
    {
      title: "Voice-to-Action",
      icon: Sparkles,
      description: "Trigger integrations directly with speech and move from ideas to execution instantly.",
      bullets: ['"Schedule a meeting"', '"Send this summary to Slack"', '"Create a task in Notion"'],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter']">
      <div className="w-full min-h-screen bg-white/75 backdrop-blur-[16px] border border-white/20 p-8 md:p-12 transition-all">
        <div className="w-full mx-auto">
          <SiteHeader />

          <section className="max-w-[980px] mx-auto text-center mb-16">
            <p className="inline-flex items-center px-5 py-2 rounded-full bg-[#e8f0ff] text-[#1b3f7c] font-semibold border border-[#c5d9ff] mb-6">
              voice mode
            </p>
            <h1 className="font-['Poppins'] text-4xl md:text-6xl font-bold text-[#112b52] mb-4">Just Speak. Nexus Handles the Rest.</h1>
            <p className="text-[#35507d] text-lg md:text-xl max-w-[840px] mx-auto">
              Capture ideas, trigger actions, and get instant answers - without touching your keyboard.
            </p>
          </section>

          <section className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
            {cards.map((card) => (
              <article
                key={card.title}
                className="bg-white/80 border border-[#c8dbff] rounded-3xl p-7 shadow-[0_10px_30px_rgba(18,48,95,0.08)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <card.icon className="w-7 h-7 text-[#1b4e99]" />
                  <h2 className="font-['Poppins'] text-2xl font-semibold text-[#13315d]">{card.title}</h2>
                </div>
                <p className="text-[#3c5682] leading-relaxed mb-4">{card.description}</p>
                <ul className="space-y-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-[#34527f]">
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-[#2a6dcf] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7 mb-14">
            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <p className="text-[#4d6791] mb-3">live demo preview</p>
              <div className="rounded-2xl border border-[#d5e5ff] bg-[#f4f8ff] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#1e4f96] font-semibold">
                    <Mic className="w-4 h-4" />
                    voice session live
                  </div>
                  <span className="text-xs bg-[#e6f4ff] text-[#2a67b6] px-2 py-1 rounded-full">15s loop</span>
                </div>
                <div className="h-36 rounded-xl bg-gradient-to-r from-[#d9e8ff] via-[#eaf3ff] to-[#d9e8ff] flex items-center justify-center">
                  <div className="flex items-end gap-1">
                    {[16, 34, 22, 41, 18, 36, 24, 30, 14].map((h, i) => (
                      <span key={i} className="w-2 rounded-full bg-[#2f68c2]" style={{ height: `${h}px` }}></span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#4c6994] mt-3">“Create a meeting summary and send it to Slack.” - command recognized.</p>
              </div>
            </div>

            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <h3 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-3">use voice mode when:</h3>
              <ul className="space-y-3 text-[#35527f]">
                {[
                  "Walking between meetings",
                  "Driving",
                  "Coding full-screen",
                  "Brainstorming ideas",
                  "Taking quick notes",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-[#2d6fd3]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-7 w-full bg-[#0d2e5c] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1a3d77] transition"
              >
                start a voice demo
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default VoicePage;
