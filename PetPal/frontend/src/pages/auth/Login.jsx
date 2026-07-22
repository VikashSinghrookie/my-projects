import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff, Mail, Lock, PawPrint } from "lucide-react";

const Field = ({ label, icon: Icon, type = "text", error, ...props }) => {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="relative">
        {Icon && <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />}
        <input
          type={isPass ? (show ? "text" : "password") : type}
          className={`w-full py-3 rounded-xl border bg-slate-50 text-sm text-slate-800 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition
            ${Icon ? "pl-10 pr-10" : "px-4"}
            ${error ? "border-red-300 bg-red-50" : "border-slate-200"}`}
          {...props}
        />
        {isPass && (
          <button type="button" tabIndex={-1} onClick={() => setShow(s => !s)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

const AuthShell = ({ children, title, subtitle }) => (
  <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4 py-12 relative overflow-hidden">
    <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-200/25 blur-3xl pointer-events-none" />
    <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-teal-200/25 blur-3xl pointer-events-none" />
    <div className="relative w-full max-w-md animate-fadeUp">
      <div className="text-center mb-7">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-[18px] shadow-lg group-hover:scale-105 transition-transform">🐾</div>
          <span className="text-2xl font-black text-slate-900">Pet<span className="text-emerald-500">Pal</span></span>
        </Link>
      </div>
      <div className="bg-white/85 backdrop-blur-xl border border-white/60 rounded-3xl shadow-xl shadow-slate-200/50 px-8 py-9">
        <div className="text-center mb-7">
          <h1 className="text-2xl font-black text-slate-900">{title}</h1>
          {subtitle && <p className="text-slate-500 text-sm mt-1.5">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  </div>
);

const Alert = ({ msg, type }) => {
  if (!msg) return null;
  return (
    <div className={`mb-4 px-4 py-3 rounded-xl border text-sm font-medium flex items-start gap-2
      ${type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-600"}`}>
      <span className="mt-0.5">{type === "success" ? "✓" : "⚠"}</span>
      {msg}
    </div>
  );
};

const SubmitBtn = ({ loading, children }) => (
  <button disabled={loading} type="submit"
    className="w-full py-3 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500
      hover:from-emerald-600 hover:to-teal-600 shadow-md hover:shadow-lg active:scale-[0.98]
      disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2">
    {loading
      ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing…</>
      : children}
  </button>
);

// ── Login ───────────────────────────────────────────────────────────────────
const Login = () => {
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault(); setError(""); setSuccess("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      if (data?.success) {
        setSuccess("Welcome back! Redirecting…");
        await loginSuccess();
        setTimeout(() => navigate("/dashboard"), 700);
      } else setError(data?.message ?? "Login failed.");
    } catch (err) { setError(err.response?.data?.message ?? "Something went wrong."); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back 🐾" subtitle="Sign in to continue to PetPal">
      <Alert msg={error} type="error" />
      <Alert msg={success} type="success" />
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Field label="Email" name="email" type="email" icon={Mail} placeholder="you@example.com" value={form.email} onChange={onChange} autoComplete="email" />
        <Field label="Password" name="password" type="password" icon={Lock} placeholder="Your password" value={form.password} onChange={onChange} autoComplete="current-password" />
        <div className="flex justify-end -mt-1">
          <Link to="/forgot-password" className="text-xs font-semibold text-emerald-600 hover:underline">Forgot password?</Link>
        </div>
        <SubmitBtn loading={loading}>Sign In →</SubmitBtn>
      </form>
      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-400">or</span><div className="flex-1 h-px bg-slate-200" />
      </div>
      <p className="text-center text-sm text-slate-500">
        Don't have an account?{" "}<Link to="/register" className="font-bold text-emerald-600 hover:underline">Register</Link>
      </p>
    </AuthShell>
  );
};

export default Login;
