import {
  Boxes,
  CheckCircle2,
  FolderGit2,
  Gauge,
  LayoutTemplate,
  MessageSquareText,
  Rocket,
  ShieldCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import SiteHeader from "../components/SiteHeader.jsx";

function StudioPage() {
  const cards = [
    {
      title: "Prompt Workspace",
      icon: LayoutTemplate,
      description: "Design and iterate prompts with version history, structured inputs, and reusable templates.",
      bullets: ["Version control for prompts", "Input/output testing", "Template library", "Experiment tracking"],
    },
    {
      title: "Team Collaboration",
      icon: Users,
      description: "Build together. Share agents, manage permissions, and keep everyone aligned in one centralized AI workspace.",
      bullets: ["Role-based access", "Shared agent library", "Commenting & feedback", "Workspace-level memory"],
    },
    {
      title: "Production Deployment",
      icon: Rocket,
      description: "Deploy AI workflows to apps, APIs, or internal tools with minimal setup.",
      bullets: ["API access", "Webhook triggers", "Environment configs", "Usage monitoring"],
    },
    {
      title: "Workflow Builder",
      icon: Workflow,
      description: "Visually chain prompts, logic, tools, and actions into production-ready AI flows.",
      bullets: ["Drag-and-drop flow editor", "Conditional branching", "Reusable workflow blocks", "One-click run testing"],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter']">
      <div className="w-full min-h-screen bg-white/75 backdrop-blur-[16px] border border-white/20 p-8 md:p-12 transition-all">
        <div className="w-full mx-auto">
          <SiteHeader />

          <section className="max-w-[980px] mx-auto text-center mb-16">
            <p className="inline-flex items-center px-5 py-2 rounded-full bg-[#e8f0ff] text-[#1b3f7c] font-semibold border border-[#c5d9ff] mb-6">
              nexus studio
            </p>
            <h1 className="font-['Poppins'] text-4xl md:text-6xl font-bold text-[#112b52] mb-4">From Prompt to Production.</h1>
            <p className="text-[#35507d] text-lg md:text-xl max-w-[840px] mx-auto">
              Stop experimenting in chats. Build production-ready AI workflows with structure, versioning, and team collaboration.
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
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#2a6dcf] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7 mb-14">
            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <p className="text-[#4d6791] mb-3">studio UI preview</p>
              <div className="rounded-2xl border border-[#d5e5ff] bg-[#f4f8ff] p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#1e4f96] font-semibold">
                    <Boxes className="w-4 h-4" />
                    agent builder
                  </div>
                  <span className="text-xs bg-[#e6f4ff] text-[#2a67b6] px-2 py-1 rounded-full">v2.3 draft</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-white border border-[#dce9ff] rounded-xl p-3 flex items-center justify-between">
                    <span>Version History</span>
                    <FolderGit2 className="w-4 h-4 text-[#2d6fd3]" />
                  </div>
                  <div className="bg-white border border-[#dce9ff] rounded-xl p-3 flex items-center justify-between">
                    <span>Prompt + Output Testing</span>
                    <Gauge className="w-4 h-4 text-[#2d6fd3]" />
                  </div>
                  <div className="bg-[#163a73] text-white rounded-xl p-3 flex items-center justify-between">
                    <span>Deploy to production</span>
                    <Rocket className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/85 border border-[#c8dbff] rounded-[2rem] p-6 md:p-7 shadow-sm">
              <h3 className="font-['Poppins'] text-2xl font-semibold text-[#13315d] mb-3">built for</h3>
              <ul className="space-y-3 text-[#35527f]">
                {[
                  { icon: Wrench, label: "Product teams building AI features" },
                  { icon: Rocket, label: "Startups deploying AI workflows" },
                  { icon: MessageSquareText, label: "Internal operations teams" },
                  { icon: ShieldCheck, label: "Developers shipping AI tools" },
                ].map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-[#2d6fd3]" />
                    {item.label}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="mt-7 w-full bg-[#0d2e5c] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1a3d77] transition"
              >
                start building in studio
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default StudioPage;
