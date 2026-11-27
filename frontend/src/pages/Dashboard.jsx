import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, MessageCircle } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  async function load() {
    try { const { data } = await api.get("/posts/mine"); setPosts(data.posts); }
    catch (err) { setError(err.response?.data?.message || "Could not load your posts."); }
  }
  useEffect(() => { load(); }, []);
  async function remove(id) {
    if (!window.confirm("Delete this post permanently?")) return;
    try { await api.delete(`/posts/${id}`); load(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete post."); }
  }
  return <section className="dashboard-page"><div className="dashboard-heading"><div><span className="eyebrow">YOUR SPACE</span><h1>Hello, {user?.name}.</h1><p className="page-intro">All your stories, in one place.</p></div><Link to="/create" className="primary-button"><Plus size={17} /> New post</Link></div>{error && <p className="form-error">{error}</p>}<div className="dashboard-stats"><div><strong>{posts.length}</strong><span>Published posts</span></div><div><strong>{posts.reduce((sum, p) => sum + Number(p.comment_count || 0), 0)}</strong><span>Comments received</span></div></div><h2 className="dashboard-subheading">Your posts</h2>{posts.length ? <div className="dashboard-posts">{posts.map((post) => <div className="dashboard-post" key={post.id}><div><span className="category-pill">{post.category || "General"}</span><Link to={`/posts/${post.id}`} className="dashboard-post-title">{post.title}</Link><span className="dashboard-post-meta">{new Date(post.created_at).toLocaleDateString("en-IN")} · <MessageCircle size={13} /> {post.comment_count || 0}</span></div><div className="dashboard-actions"><button className="icon-button" onClick={() => navigate(`/edit/${post.id}`)} title="Edit"><Pencil size={17} /></button><button className="icon-button danger-icon" onClick={() => remove(post.id)} title="Delete"><Trash2 size={17} /></button></div></div>)}</div> : <div className="empty-state"><h3>Your first story is waiting.</h3><p>You haven't published anything yet.</p><Link to="/create" className="text-link">Create your first post →</Link></div>}</section>;
}