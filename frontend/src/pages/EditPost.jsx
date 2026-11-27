import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "General", excerpt: "", content: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/posts/${id}`).then(({ data }) => {
      const p = data.post;
      setForm({ title: p.title, category: p.category || "General", excerpt: p.excerpt || "", content: p.content });
    }).catch((err) => setError(err.response?.data?.message || "Could not load post."))
      .finally(() => setLoading(false));
  }, [id]);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      await api.put(`/posts/${id}`, form);
      navigate(`/posts/${id}`);
    } catch (err) { setError(err.response?.data?.message || "Could not update post."); }
  }

  if (loading) return <p className="state-message">Loading editor...</p>;
  return <section className="editor-page"><span className="eyebrow">REFINE YOUR STORY</span><h1>Edit post</h1><form className="editor-form" onSubmit={submit}>{error && <p className="form-error">{error}</p>}<label>Title<input name="title" value={form.title} onChange={update} required /></label><label>Category<select name="category" value={form.category} onChange={update}><option>Technology</option><option>Lifestyle</option><option>Education</option><option>Travel</option><option>Creativity</option><option>Business</option><option>General</option></select></label><label>Short description<input name="excerpt" value={form.excerpt} onChange={update} /></label><label>Your story<textarea name="content" value={form.content} onChange={update} required rows="14" /></label><div className="editor-actions"><button type="button" className="secondary-button" onClick={() => navigate(-1)}>Cancel</button><button className="primary-button">Save changes</button></div></form></section>;
}