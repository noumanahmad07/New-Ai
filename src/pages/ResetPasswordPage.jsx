import { Bot, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

function ResetPasswordPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f8faff] to-[#f0f3fd] font-['Inter'] p-6 md:p-10 flex items-center justify-center">
      <div className="w-full max-w-[520px] bg-white/85 backdrop-blur rounded-[2rem] border border-[#cfe0ff] shadow-[0_25px_60px_-20px_rgba(12,45,95,0.35)] p-8 md:p-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-[#1d3b6f] text-white w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-[#1d3b6f]/30">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-['Poppins'] text-2xl font-bold text-[#14315f]">reset password</h1>
            <p className="text-[#47608a] text-sm">set your new secure password</p>
          </div>
        </div>

        <form className="space-y-5">
          <label className="block">
            <span className="text-sm font-semibold text-[#1a3a6d] mb-2 block">new password</span>
            <div className="flex items-center gap-2 bg-[#f3f7ff] border border-[#c7d9ff] rounded-2xl px-4 py-3">
              <KeyRound className="w-4 h-4 text-[#3b5e97]" />
              <input type="password" placeholder="new password" className="w-full bg-transparent outline-none" />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#1a3a6d] mb-2 block">confirm password</span>
            <div className="flex items-center gap-2 bg-[#f3f7ff] border border-[#c7d9ff] rounded-2xl px-4 py-3">
              <KeyRound className="w-4 h-4 text-[#3b5e97]" />
              <input type="password" placeholder="confirm password" className="w-full bg-transparent outline-none" />
            </div>
          </label>

          <button
            type="button"
            className="w-full bg-[#0d2e5c] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1a3d77] transition"
          >
            update password
          </button>
        </form>

        <p className="text-center mt-6 text-[#4b6190]">
          <Link to="/login" className="text-[#1a4ea0] font-semibold hover:underline">
            back to login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
