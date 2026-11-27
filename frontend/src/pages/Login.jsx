import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      saveSession(data); navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to log in. Please try again.");
    } finally { setLoading(false); }
  }

  return <section className="auth-layout"><div className="auth-decoration"><span className="eyebrow">WELCOME BACK</span><h1>Your next idea<br />starts here.</h1><p>Pick up where you left off and keep sharing your perspective.</p></div><form className="form-card" onSubmit={submit}><span className="eyebrow">YOUR ACCOUNT</span><h2>Log in</h2><p className="form-subtitle">Welcome back to InkSpace.</p>{error && <p className="form-error">{error}</p>}<label>Email address<input type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label><label>Password<input type="password" name="password" value={form.password} onChange={update} required placeholder="Enter your password" /></label><button className="primary-button full-button" disabled={loading}>{loading ? "Logging in..." : "Log in"}</button><p className="form-switch">New to InkSpace? <Link to="/register">Create an account</Link></p></form></section>;
}