import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

// Change this if your backend runs elsewhere
const ENDPOINT = "http://localhost:8000/auth/register";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { ok: boolean, msg: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    if (!username.trim() || !email.trim() || !password) {
      setResult({ ok: false, msg: "Sab fields bharo." });
      return;
    }

    if (password.length < 6) {
      setResult({ ok: false, msg: "Password kam se kam 6 characters ka hona chahiye." });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(ENDPOINT, {
        username: username.trim(),
        email: email.trim(),
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setResult({ ok: true, msg: "Account ban gaya ✅" });
      navigate("/");
    } catch (err) {
      const msg = err.response?.data?.message || "Kuch galat ho gaya.";
      setResult({ ok: false, msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sf-wrap">
      <style>{`
        .sf-wrap {
          --teal: #0f766e;
          --teal-bright: #14b8a6;
          --ink: #0f172a;
          --muted: #64748b;
          --line: #e2e8f0;
          --bg: #f8fafc;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          color: var(--ink);
          max-width: 420px;
          margin: 48px auto;
          padding: 0 16px;
        }
        .sf-card {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 28px 26px 30px;
          box-shadow: 0 1px 2px rgba(15,23,42,.04), 0 12px 32px -18px rgba(15,118,110,.35);
        }
        .sf-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 600; letter-spacing: .08em;
          text-transform: uppercase; color: var(--teal);
          margin-bottom: 6px;
        }
        .sf-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal-bright); }
        .sf-title { font-size: 22px; font-weight: 700; margin: 0 0 22px; letter-spacing: -.01em; }
        .sf-field { margin-bottom: 16px; }
        .sf-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: #334155; }
        .sf-input {
          width: 100%; box-sizing: border-box;
          padding: 11px 13px; font-size: 14px;
          border: 1px solid var(--line); border-radius: 10px;
          background: var(--bg); color: var(--ink);
          outline: none; transition: border-color .15s, box-shadow .15s, background .15s;
        }
        .sf-input:focus {
          border-color: var(--teal-bright);
          box-shadow: 0 0 0 3px rgba(20,184,166,.15);
          background: #fff;
        }
        .sf-btn {
          width: 100%; margin-top: 8px; padding: 12px;
          font-size: 15px; font-weight: 600; color: #fff;
          background: var(--teal); border: none; border-radius: 10px;
          cursor: pointer; transition: background .15s, transform .05s;
        }
        .sf-btn:hover:not(:disabled) { background: #0d5f58; }
        .sf-btn:active:not(:disabled) { transform: translateY(1px); }
        .sf-btn:disabled { opacity: .6; cursor: not-allowed; }
        .sf-msg { margin-top: 14px; padding: 10px 13px; border-radius: 10px; font-size: 13.5px; font-weight: 500; }
        .sf-msg.ok  { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
        .sf-msg.err { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }
        .sf-switch { margin-top: 18px; text-align: center; font-size: 13.5px; color: var(--muted); }
        .sf-switch a { color: var(--teal); font-weight: 600; text-decoration: none; }
        .sf-switch a:hover { text-decoration: underline; }
      `}</style>

      <div className="sf-card">
        <span className="sf-eyebrow"><span className="sf-dot" /> Get started</span>
        <h2 className="sf-title">Create an account</h2>

        <form onSubmit={handleSubmit}>
          <div className="sf-field">
            <label className="sf-label">Username</label>
            <input
              className="sf-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. omsingh"
              autoComplete="username"
            />
          </div>

          <div className="sf-field">
            <label className="sf-label">Email</label>
            <input
              className="sf-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className="sf-field">
            <label className="sf-label">Password</label>
            <input
              className="sf-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
          </div>

          <button className="sf-btn" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        {result && (
          <div className={`sf-msg ${result.ok ? "ok" : "err"}`}>{result.msg}</div>
        )}

        <div className="sf-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}
