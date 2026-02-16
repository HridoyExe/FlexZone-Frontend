import { useState } from "react";
import { useForm } from "react-hook-form";
import useAuthContext from "../../../hooks/useAuthContext";
import { useNavigate, Link } from "react-router-dom";
import AlertError from "../../../components/AlertError";
import { FiEye, FiEyeOff } from "react-icons/fi";

const RegisterForm = () => {
  const { registerUser, errorMsg } = useAuthContext();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (data.password !== data.confirm_password) {
      alert("Passwords do not match");
      return;
    }

    const userData = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      password: data.password,
    };

    setSubmitting(true);
    try {
      const result = await registerUser(userData);
      setSubmitting(false);

      if (result.success) {
        setSuccessMsg(result.message);
        setTimeout(() => navigate("/login"), 3000);
      }
    } catch (err) {
      setSubmitting(false);
      console.log("Registration failed:", err);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-10 md:p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none transition-all group-hover:bg-red-600/10"></div>

      <header className="mb-10 text-center space-y-2">
        <span className="text-red-500 font-black uppercase text-[10px] tracking-[0.4em] block">Tactical Enrollment</span>
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">New <span className="text-red-600">Warrior</span></h2>
      </header>

      {/* Error Alert */}
      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/20 p-5 mb-8 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
          <span className="text-red-500">⚠️</span>
          <p className="text-[11px] font-black uppercase tracking-widest text-red-200 leading-relaxed">{errorMsg}</p>
        </div>
      )}

      {/* Success Alert */}
      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/20 p-5 mb-8 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
          <span className="text-green-500 text-lg">✓</span>
          <p className="text-[11px] font-black uppercase tracking-widest text-green-400 leading-relaxed">{successMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Full Name Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">First Name</label>
            <input
              {...register("first_name", { required: "Required" })}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-bold placeholder:text-slate-800"
              placeholder="Code Name"
            />
            {errors.first_name && <p className="text-red-500 text-[9px] font-black uppercase ml-1">{errors.first_name.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Last Name</label>
            <input
              {...register("last_name", { required: "Required" })}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-bold placeholder:text-slate-800"
              placeholder="Origin"
            />
            {errors.last_name && <p className="text-red-500 text-[9px] font-black uppercase ml-1">{errors.last_name.message}</p>}
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Coordinates</label>
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-bold placeholder:text-slate-800"
            placeholder="identification@sector.com"
          />
          {errors.email && <p className="text-red-500 text-[9px] font-black uppercase ml-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Secret Key</label>
          <div className="relative">
            <input
              {...register("password", { required: "Password is required" })}
              type={showPassword ? "text" : "password"}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-bold pr-12 placeholder:text-slate-800"
              placeholder="••••••••"
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-600 hover:text-white transition-colors"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>
          {errors.password && <p className="text-red-500 text-[9px] font-black uppercase ml-1">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Re-verify</label>
          <div className="relative">
            <input
              {...register("confirm_password", {
                required: "Verification required",
                validate: (value) => value === watch("password") || "Passwords do not match",
              })}
              type={showConfirmPassword ? "text" : "password"}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600/50 outline-none transition-all font-bold pr-12 placeholder:text-slate-800"
              placeholder="••••••••"
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-600 hover:text-white transition-colors"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>
          {errors.confirm_password && <p className="text-red-500 text-[9px] font-black uppercase ml-1">{errors.confirm_password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl transition-all duration-500 active:scale-95 flex items-center justify-center mt-4
            ${submitting ? "bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700" : "bg-red-600 text-white hover:bg-red-700 shadow-red-900/40"}
          `}
        >
          {submitting ? (
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-slate-600 border-t-white rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : "Initialize Registration"}
        </button>
      </form>

      <div className="text-center mt-8">
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
          Existing operative?{" "}
          <Link to="/login" className="text-red-500 hover:text-red-400 transition-colors">
            // Execute Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
