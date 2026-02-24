import {
  BrainCircuit,
  Bot,
  CheckCircle2,
  Cpu,
  Link2,
  Sparkles,
  Workflow,
} from "lucide-react";
import SiteHeader from "../components/SiteHeader.jsx";

function CapabilitiesPage() {
  const cards = [
    {
      title: "Context Memory",
      icon: BrainCircuit,
      description:
        "Nexus builds a living understanding of you - your projects, tone, goals, and workflows - so you never repeat yourself.",
      bullets: [
        "Remembers conversations",
        "Learns your writing style",
        "Keeps long-term project history",
        "Personalizes responses automatically",
      ],
    },
    {
      title: "Automation",
      icon: Workflow,
      description:
        "Turn conversations into actions. Trigger workflows, update tools, and eliminate repetitive tasks without switching tabs.",
      bullets: [
        "Send emails",
        "Create calendar events",
        "Update Notion pages",
        "Trigger Slack messages",
        "Sync project updates",
      ],
    },
    {
      title: "Advanced Reasoning",
      icon: Sparkles,
      description:
        "From architecture planning to debugging production issues, Nexus thinks in structured steps and delivers clear execution paths.",
      bullets: [
        "Multi-step task planning",
        "Code debugging support",
        "Strategy breakdowns",
        "Decision analysis",
      ],
    },
    {
      title: "Integrations",
      icon: Link2,
      description: "100+ tools supported. Connect your entire stack in minutes and keep context flowing across apps.",
      bullets: [
        "Slack, Gmail, Notion, Calendar",
        "Developer toolchain support",
        "No-code style setup",
        "Bi-directional sync",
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
              nexus features
            </p>
            <h1 className="font-['Poppins'] text-4xl md:text-6xl font-bold text-[#112b52] mb-4">
              Built to Think. Designed to Act.
            </h1>
            <p className="text-[#35507d] text-lg md:text-xl max-w-[820px] mx-auto">
              Replace scattered tools with one intelligent system that understands context, automates work, and reasons through complexity.
            </p>
            <p className="text-[#4b6590] mt-3 text-base md:text-lg">Your AI that remembers, automates, and reasons.</p>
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
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#2a6dcf] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="max-w-[1200px] mx-auto bg-white/80 border border-[#c8dbff] rounded-[2rem] p-7 md:p-8 mb-14">
            <h3 className="font-['Poppins'] text-2xl md:text-3xl font-semibold text-[#13315d] mb-5">what this means for you</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "2x faster task completion",
                "No context loss between sessions",
                "Fewer tools, fewer tabs",
                "Less repetition, more flow",
              ].map((item) => (
                <div key={item} className="bg-[#eef5ff] border border-[#d0e2ff] rounded-2xl px-4 py-4 text-[#244876] font-medium">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <p className="text-[#4d6791] mb-3">demo preview</p>
              <div className="rounded-2xl border border-[#d5e5ff] bg-[#f4f8ff] p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#1e4f96] font-semibold">
                    <Bot className="w-4 h-4" />
                    nexus automation
                  </div>
                  <span className="text-xs bg-[#e6f4ff] text-[#2a67b6] px-2 py-1 rounded-full">live</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-white border border-[#dce9ff] rounded-xl p-3">When a meeting ends, summarize notes and email action items.</div>
                  <div className="bg-[#163a73] text-white rounded-xl p-3">Done. Notes sent to team, calendar follow-up created, Notion page updated.</div>
                </div>
              </div>
            </div>

            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <h3 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-3">from prompt to execution</h3>
              <p className="text-[#3d5a86] mb-4">
                Nexus doesn&apos;t stop at answers. It coordinates your apps, keeps context alive, and helps you execute end-to-end workflows.
              </p>
              <ul className="space-y-2 text-[#35527f]">
                <li className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#2d6fd3]" />
                  Understands intent and context
                </li>
                <li className="flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-[#2d6fd3]" />
                  Triggers multi-step automations
                </li>
                <li className="flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-[#2d6fd3]" />
                  Learns from ongoing workflows
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CapabilitiesPage;
