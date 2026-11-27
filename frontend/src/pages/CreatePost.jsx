import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", category: "Lifestyle", excerpt: "", content: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await api.post("/posts", form);
      navigate(`/posts/${data.post.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not publish your post.");
    } finally { setLoading(false); }
  }

  return <section className="editor-page"><span className="eyebrow">YOUR NEXT STORY</span><h1>Create a post</h1><p className="page-intro">A good story begins with a first draft.</p><form className="editor-form" onSubmit={submit}>{error && <p className="form-error">{error}</p>}<label>Title<input name="title" value={form.title} onChange={update} required maxLength="180" placeholder="Give your story a title..." /></label><label>Category<select name="category" value={form.category} onChange={update}><option>Technology</option><option>Lifestyle</option><option>Education</option><option>Travel</option><option>Creativity</option><option>Business</option><option>General</option></select></label><label>Short description<input name="excerpt" value={form.excerpt} onChange={update} maxLength="240" placeholder="A one-line introduction (optional)" /></label><label>Your story<textarea name="content" value={form.content} onChange={update} required minLength="10" rows="14" placeholder="Start writing your thoughts..." /></label><div className="editor-actions"><button type="button" className="secondary-button" onClick={() => navigate(-1)}>Cancel</button><button className="primary-button" disabled={loading}>{loading ? "Publishing..." : "Publish story"}</button></div></form></section>;
}