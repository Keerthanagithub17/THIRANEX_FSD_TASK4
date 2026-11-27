import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      saveSession(data); navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create account.");
    } finally { setLoading(false); }
  }

  return <section className="auth-layout"><div className="auth-decoration"><span className="eyebrow">MAKE YOURSELF HEARD</span><h1>Every voice<br />has a story.</h1><p>Create your space, publish your thoughts, and join a community of curious minds.</p></div><form className="form-card" onSubmit={submit}><span className="eyebrow">JOIN THE COMMUNITY</span><h2>Create account</h2><p className="form-subtitle">It only takes a moment to get started.</p>{error && <p className="form-error">{error}</p>}<label>Your name<input name="name" value={form.name} onChange={update} required minLength="2" placeholder="Your name" /></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label><label>Password<input type="password" name="password" value={form.password} onChange={update} required minLength="6" placeholder="At least 6 characters" /></label><button className="primary-button full-button" disabled={loading}>{loading ? "Creating account..." : "Create account"}</button><p className="form-switch">Already have an account? <Link to="/login">Log in</Link></p></form></section>;
}