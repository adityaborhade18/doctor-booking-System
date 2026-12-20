import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient", specialization: "", qualification: "", experience: 0, consultationFee: 500, city: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form); else await login({ email: form.email, password: form.password });
      navigate(form.role === "doctor" ? "/doctor-dashboard" : "/");
    } catch (err) { setError(err.response?.data?.message || "Something went wrong"); }
    finally { setBusy(false); }
  }

  return <main className="max-w-md mx-auto p-6"><form onSubmit={submit} className="bg-white border rounded-2xl p-6 shadow-sm space-y-4">
    <h1 className="text-2xl font-bold">{isRegister ? "Create your account" : "Welcome back"}</h1>
    {error && <p className="text-red-600 text-sm">{error}</p>}
    {isRegister && <><label className="block text-sm">Full name<input name="name" value={form.name} onChange={change} required minLength="2" /></label></>}
    <label className="block text-sm">Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
    <label className="block text-sm">Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" /></label>
    {isRegister && <><label className="block text-sm">Register as<select name="role" value={form.role} onChange={change}><option value="patient">Patient</option><option value="doctor">Doctor</option></select></label>
      {form.role === "doctor" && <div className="space-y-3 border-t pt-3"><label className="block text-sm">Specialization<input name="specialization" value={form.specialization} onChange={change} required /></label><label className="block text-sm">Qualification<input name="qualification" value={form.qualification} onChange={change} required /></label><label className="block text-sm">Experience (years)<input type="number" min="0" name="experience" value={form.experience} onChange={change} /></label><label className="block text-sm">Consultation fee (₹)<input type="number" min="0" name="consultationFee" value={form.consultationFee} onChange={change} required /></label><label className="block text-sm">City<input name="city" value={form.city} onChange={change} required /></label><p className="text-xs text-amber-700">Doctor accounts require administrator approval before public listing.</p></div>}</>}
    <button disabled={busy} className="w-full bg-teal-700 text-white rounded-lg p-3 disabled:opacity-50">{busy ? "Please wait..." : isRegister ? "Register" : "Login"}</button>
    <p className="text-sm text-slate-500">{isRegister ? "Already registered?" : "New to SmartCare?"} <Link className="text-teal-700 font-semibold" to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Create account"}</Link></p>
  </form></main>;
}
