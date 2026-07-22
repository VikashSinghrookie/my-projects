import React, { useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { verifyAccount, sendVerifyOtp, sendResetOtp, resetPassword } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { Mail, Lock } from "lucide-react";

const Shell = ({ title, subtitle, children }) => (
  <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4 py-12 relative overflow-hidden">
    <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-200/25 blur-3xl" />
    <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-teal-200/25 blur-3xl" />
    <div className="relative w-full max-w-md animate-fadeUp">
      <div className="text-center mb-7">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-[18px] shadow-lg group-hover:scale-105 transition-transform">🐾</div>
          <span className="text-2xl font-black text-slate-900">Pet<span className="text-emerald-500">Pal</span></span>
        </Link>
      </div>
      <div className="bg-white/85 backdrop-blur-xl border border-white/60 rounded-3xl shadow-xl px-8 py-9">
        <div className="text-center mb-7">
          <h1 className="text-2xl font-black text-slate-900">{title}</h1>
          {subtitle && <p className="text-slate-500 text-sm mt-1.5">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  </div>
);

const Alert = ({ msg, type }) => !msg ? null : (
  <div className={`mb-4 px-4 py-3 rounded-xl border text-sm font-medium
    ${type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-600"}`}>
    {msg}
  </div>
);

const Btn = ({ loading, children }) => (
  <button disabled={loading} type="submit"
    className="w-full py-3 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500
      hover:from-emerald-600 hover:to-teal-600 shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2">
    {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing…</> : children}
  </button>
);

/* ─── Verify OTP ─────────────────────────────────────────────────────────── */
export const VerifyOtp = () => {
  const { refreshUser } = useAuth();
  const navigate = useNavigate();
  const [digits, setDigits] = useState(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const refs = useRef([]);

  const onKey = (e, i) => {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    const next = [...digits]; next[i] = val; setDigits(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };
  const onKD = (e, i) => { if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus(); };
  const onPaste = e => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...digits]; text.split("").forEach((c, i) => { next[i] = c; }); setDigits(next);
    refs.current[Math.min(text.length, 5)]?.focus();
  };

  const onSubmit = async e => {
    e.preventDefault(); setError(""); setSuccess("");
    const otp = digits.join("");
    if (otp.length < 6) { setError("Enter all 6 digits."); return; }
    setLoading(true);
    try {
      const { data } = await verifyAccount(otp);
      if (data?.success) { setSuccess("Email verified! 🎉"); await refreshUser(); setTimeout(() => navigate("/dashboard"), 800); }
      else setError(data?.message ?? "Verification failed.");
    } catch { setError("Invalid or expired OTP."); }
    finally { setLoading(false); }
  };

  const resend = async () => {
    try { await sendVerifyOtp(); setSuccess("OTP resent to your email 📬"); } catch { setError("Failed to resend."); }
  };

  return (
    <Shell title="Verify Email 📬" subtitle="Enter the 6-digit code we sent you">
      <Alert msg={error} type="error" /><Alert msg={success} type="success" />
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <div className="flex gap-2 justify-center" onPaste={onPaste}>
          {digits.map((d, i) => (
            <input key={i} ref={el => { refs.current[i] = el; }} type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e => onKey(e, i)} onKeyDown={e => onKD(e, i)}
              className={`w-11 h-12 text-center text-xl font-black rounded-xl border-2 bg-slate-50 text-slate-800 focus:outline-none transition-all
                ${d ? "border-emerald-400 bg-emerald-50 text-emerald-700" : "border-slate-200 focus:border-emerald-400"}`} />
          ))}
        </div>
        <Btn loading={loading}>Verify OTP →</Btn>
        <p className="text-center text-xs text-slate-400">
          Didn't get the code?{" "}
          <button type="button" onClick={resend} className="text-emerald-600 font-semibold hover:underline">Resend</button>
        </p>
      </form>
      <div className="mt-5 text-center">
        <Link to="/login" className="text-sm text-slate-500 hover:text-emerald-600 font-medium">← Back to Login</Link>
      </div>
    </Shell>
  );
};

/* ─── Forgot Password ────────────────────────────────────────────────────── */
export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async e => {
    e.preventDefault(); setError("");
    if (!email) { setError("Please enter your email."); return; }
    setLoading(true);
    try {
      const { data } = await sendResetOtp(email);
      if (data?.success) { setSent(true); setTimeout(() => navigate("/reset-password", { state: { email } }), 1400); }
      else setError(data?.message ?? "Failed to send OTP.");
    } catch { setError("Something went wrong."); }
    finally { setLoading(false); }
  };

  return (
    <Shell title="Forgot Password 🔑" subtitle="We'll send a reset code to your email">
      <Alert msg={error} type="error" />
      {sent ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl">📬</div>
          <p className="font-bold text-slate-800">Check your inbox!</p>
          <p className="text-sm text-slate-500">Redirecting to reset page…</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition" />
            </div>
          </div>
          <Btn loading={loading}>Send Reset OTP →</Btn>
        </form>
      )}
      <div className="mt-5 text-center">
        <Link to="/login" className="text-sm text-slate-500 hover:text-emerald-600 font-medium">← Back to Login</Link>
      </div>
    </Shell>
  );
};

/* ─── Reset Password ─────────────────────────────────────────────────────── */
export const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: location.state?.email ?? "", otp: "", newPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [done, setDone] = useState(false);
  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault(); setError(""); setSuccess("");
    if (!form.email || !form.otp || !form.newPassword) { setError("All fields required."); return; }
    if (form.newPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    try {
      const { data } = await resetPassword(form);
      if (data?.success) { setDone(true); setSuccess("Password reset! 🎉"); setTimeout(() => navigate("/login"), 1500); }
      else setError(data?.message ?? "Reset failed.");
    } catch { setError("Something went wrong."); }
    finally { setLoading(false); }
  };

  return (
    <Shell title="Reset Password 🔒" subtitle="Enter the OTP and choose a new password">
      <Alert msg={error} type="error" /><Alert msg={success} type="success" />
      {done ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl">✅</div>
          <p className="font-bold text-slate-800">Password updated! Redirecting…</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {[
            { label: "Email", name: "email", type: "email", icon: Mail, placeholder: "you@example.com" },
            { label: "OTP Code", name: "otp", type: "text", icon: null, placeholder: "6-digit code" },
            { label: "New Password", name: "newPassword", type: "password", icon: Lock, placeholder: "Min. 6 characters" },
          ].map(({ label, name, type, icon: Icon, placeholder }) => (
            <div key={name} className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
              <div className="relative">
                {Icon && <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />}
                <input type={type} name={name} placeholder={placeholder} value={form[name]} onChange={onChange}
                  className={`w-full py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition ${Icon ? "pl-10 pr-4" : "px-4"}`} />
              </div>
            </div>
          ))}
          <Btn loading={loading}>Reset Password →</Btn>
        </form>
      )}
      <div className="mt-5 text-center">
        <Link to="/forgot-password" className="text-sm text-slate-500 hover:text-emerald-600 font-medium">← Back</Link>
      </div>
    </Shell>
  );
};

export default VerifyOtp;
