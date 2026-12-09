import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { BrandLogo } from "../components/site/Logo";
import { api, formatApiError } from "../lib/api";
import { useAuth } from "../lib/auth";

export default function AdminLogin() {
  const { user, setUser } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setUser(data); nav("/admin");
    } catch (e2) {
      setErr(formatApiError(e2.response?.data?.detail) || e2.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[var(--navy)] px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[20px] bg-white p-8 shadow-[var(--shadow-raised)]" data-testid="admin-login-form">
        <div className="flex justify-center"><BrandLogo /></div>
        <h1 className="font-display mt-6 flex items-center gap-2 text-2xl text-[var(--navy)]"><Lock className="h-5 w-5 text-[var(--teal)]" /> Team login</h1>
        <div className="mt-6 space-y-4">
          <div className="space-y-2"><Label htmlFor="em">Email</Label><Input id="em" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11" data-testid="admin-email-input" /></div>
          <div className="space-y-2"><Label htmlFor="pw">Password</Label><Input id="pw" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="h-11" data-testid="admin-password-input" /></div>
        </div>
        {err && <p className="mt-4 text-sm text-[var(--red)]" data-testid="admin-login-error">{err}</p>}
        <button type="submit" disabled={busy} data-testid="admin-login-submit" className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-[var(--navy)] font-semibold text-white transition-colors hover:bg-[var(--teal)]">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : "Sign in"}
        </button>
      </form>
    </div>
  );
}
