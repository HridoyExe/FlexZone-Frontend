import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthContext from "../../../hooks/useAuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { loginUser, errorMsg } = useAuthContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const result = await loginUser({ email, password });
    setSubmitting(false);

    if (result.success) navigate("/");
  };

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-10 md:p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none transition-all group-hover:bg-red-600/10"></div>

      <header className="mb-10 text-center space-y-2">
        <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block">Authentication</span>
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Access <span className="text-red-600">Grid</span></h2>
      </header>

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/20 p-5 mb-8 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
          <span className="text-red-500">⚠️</span>
          <p className="text-[11px] font-black uppercase tracking-widest text-red-200 leading-relaxed">{errorMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-3">
          <label htmlFor="email" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Coordinates</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all placeholder:text-slate-700 font-bold"
            placeholder="Enter identification email"
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="password" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Security Key</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all placeholder:text-slate-700 font-bold pr-12"
              placeholder="Enter access code"
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-600 hover:text-white transition-colors"
              onClick={() => setShowPassword(prev => !prev)}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-[9px] font-black uppercase tracking-widest">
          <Link to="/reset-password" title="Initialize Recovery" className="text-slate-500 hover:text-red-500 transition-colors w-fit">
                        // Forgot access code?
          </Link>
          <Link to="/resend-activation" title="Request Re-auth" className="text-slate-500 hover:text-red-500 transition-colors w-fit">
                        // Resend activation protocol
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl transition-all duration-500 active:scale-95 flex items-center justify-center
                        ${submitting ? "bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700" : "bg-red-600 text-white hover:bg-red-700 shadow-red-900/40"}
                    `}
        >
          {submitting ? (
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-slate-600 border-t-white rounded-full animate-spin"></div>
              <span>Verifying...</span>
            </div>
          ) : "Initialize Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
