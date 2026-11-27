import { useEffect, useState } from "react";
import { Search, PenLine, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/posts")
      .then(({ data }) => setPosts(data.posts))
      .catch(() => setError("Could not load posts. Check that the backend and database are running."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = posts.filter((post) =>
    `${post.title} ${post.content} ${post.author_name} ${post.category}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A COMMUNITY FOR IDEAS</span>
          <h1>Stories worth<br /><em>sharing.</em></h1>
          <p>A home for thoughtful writing, fresh perspectives, and the ideas that bring us together.</p>
          <Link to="/create" className="primary-button"><PenLine size={17} /> Start writing</Link>
        </div>
        <div className="hero-art">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-note"><span>THE DAILY NOTE</span><strong>Write what<br />moves you.</strong><small>Ideas grow when shared.</small></div>
          <span className="art-spark">✳</span>
        </div>
      </section>

      <section className="feed-section">
        <div className="section-heading">
          <div><span className="eyebrow">THE COMMUNITY</span><h2>Latest stories</h2></div>
          <label className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search stories..." /></label>
        </div>
        {loading ? <p className="state-message">Loading stories...</p> :
          error ? <p className="state-message error-text">{error}</p> :
          filtered.length ? <div className="posts-grid">{filtered.map((post) => <PostCard key={post.id} post={post} />)}</div> :
          <div className="empty-state"><h3>No stories found</h3><p>Try another search, or be the first to publish a story.</p><Link to="/create" className="text-link">Write a post <ArrowUpRight size={16} /></Link></div>}
      </section>
    </>
  );
}