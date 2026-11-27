import { Link } from "react-router-dom";
import { MessageCircle, Clock3 } from "lucide-react";

export default function PostCard({ post }) {
  const date = new Date(post.created_at).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
  return (
    <article className="post-card">
      <div className="post-card-top">
        <span className="category-pill">{post.category || "General"}</span>
        <span className="post-date"><Clock3 size={14} /> {date}</span>
      </div>
      <Link to={`/posts/${post.id}`} className="post-card-title">{post.title}</Link>
      <p className="post-excerpt">{post.excerpt || `${post.content.slice(0, 150)}...`}</p>
      <div className="post-card-bottom">
        <span className="author-avatar">{post.author_name?.[0]?.toUpperCase() || "A"}</span>
        <span className="author-name">{post.author_name}</span>
        <span className="comment-count"><MessageCircle size={15} /> {post.comment_count || 0}</span>
      </div>
    </article>
  );
}