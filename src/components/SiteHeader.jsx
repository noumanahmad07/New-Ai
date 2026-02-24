import { Bot, Sparkles } from "lucide-react";
import { NavLink, Link as RouterLink } from "react-router-dom";

function SiteHeader() {
  const navItems = [
    { label: "Home", to: "/" },
    { label: "Features", to: "/capabilities" },
    { label: "Voice", to: "/voice" },
    { label: "Studio", to: "/studio" },
    { label: "Pricing", to: "/pricing" },
  ];

  return (
    <nav className="flex items-center justify-between flex-wrap gap-6 mb-14">
      <RouterLink to="/" className="flex items-center gap-2.5">
        <div className="bg-[#1d3b6f] text-white w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-[#1d3b6f]/30">
          <Bot className="w-6 h-6" />
        </div>
        <span className="font-['Poppins'] font-bold text-2xl bg-gradient-to-r from-[#123256] to-[#2b4b8c] bg-clip-text text-transparent">
          nexus.ai
        </span>
      </RouterLink>

      <div className="hidden md:flex gap-8 font-medium text-[#253c64]">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className="group relative px-3 py-1.5 rounded-full transition-all duration-300 hover:text-[#0f2992] hover:bg-[#e8f0ff] hover:-translate-y-0.5"
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? "text-[#0f2992]" : ""}>{item.label}</span>
                <span
                  className={`absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#2b4f9e] origin-left transition-transform duration-300 group-hover:scale-x-100 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                ></span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <RouterLink
          to="/login"
          className="bg-transparent border-2 border-[#2e4d88] text-[#1d3970] px-6 py-2.5 rounded-full font-semibold hover:bg-[#1d3d82]/10 hover:border-[#183e79] transition"
        >
          login
        </RouterLink>
        <button className="bg-[#0d2e5c] text-white border border-[#3865b0] px-8 py-3 rounded-full font-semibold shadow-lg shadow-[#122f5f]/50 hover:bg-[#1a3d77] hover:-translate-y-1 hover:shadow-xl transition flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          try nexus
        </button>
      </div>
    </nav>
  );
}

export default SiteHeader;
