import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MessageCircle, Trash2, Pencil } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data.post); setComments(data.comments);
    } catch (err) { setError(err.response?.data?.message || "Could not load this story."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [id]);

  async function addComment(e) {
    e.preventDefault(); setError("");
    try {
      await api.post(`/posts/${id}/comments`, { content: comment });
      setComment(""); load();
    } catch (err) { setError(err.response?.data?.message || "Could not add comment."); }
  }
  async function deletePost() {
    if (!window.confirm("Delete this post permanently?")) return;
    try { await api.delete(`/posts/${id}`); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Could not delete post."); }
  }
  async function deleteComment(commentId) {
    if (!window.confirm("Delete this comment?")) return;
    try { await api.delete(`/comments/${commentId}`); load(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete comment."); }
  }

  if (loading) return <p className="state-message">Loading story...</p>;
  if (!post) return <p className="state-message error-text">{error || "Story not found."}</p>;
  const isAuthor = user && user.id === post.user_id;

  return <article className="article-page">
    <Link to="/" className="back-link">← Back to stories</Link>
    <div className="article-heading"><span className="category-pill">{post.category || "General"}</span><h1>{post.title}</h1><div className="article-meta"><span className="author-avatar">{post.author_name?.[0]?.toUpperCase()}</span><strong>{post.author_name}</strong><span>·</span><span>{new Date(post.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>{isAuthor && <div className="article-actions"><Link className="secondary-button" to={`/edit/${id}`}><Pencil size={15} /> Edit</Link><button className="danger-button" onClick={deletePost}><Trash2 size={15} /> Delete</button></div>}</div>
    {error && <p className="form-error">{error}</p>}
    {post.excerpt && <p className="article-excerpt">{post.excerpt}</p>}
    <div className="article-content">{post.content}</div>
    <section className="comments-section"><h2><MessageCircle size={21} /> Conversation <span>({comments.length})</span></h2>
      {user ? <form className="comment-form" onSubmit={addComment}><textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your thoughts..." required minLength="1" maxLength="1000" rows="3" /><button className="primary-button" disabled={!comment.trim()}>Post comment</button></form> : <p className="login-prompt"><Link to="/login">Log in</Link> to join the conversation.</p>}
      <div className="comments-list">{comments.map((item) => <div className="comment-item" key={item.id}><span className="author-avatar">{item.author_name?.[0]?.toUpperCase()}</span><div className="comment-body"><div className="comment-head"><strong>{item.author_name}</strong><span>{new Date(item.created_at).toLocaleDateString("en-IN")}</span>{user?.id === item.user_id && <button className="delete-comment" onClick={() => deleteComment(item.id)} title="Delete comment"><Trash2 size={14} /></button>}</div><p>{item.content}</p></div></div>)}{comments.length === 0 && <p className="muted">No comments yet. Start the conversation.</p>}</div>
    </section>
  </article>;
}