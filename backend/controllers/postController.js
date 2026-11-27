const db = require("../config/db");

exports.getAllPosts = async (req, res) => {
  try {
    const [posts] = await db.execute(`
      SELECT p.id, p.user_id, p.title, p.content, p.excerpt, p.category, p.created_at,
             u.name AS author_name, COUNT(c.id) AS comment_count
      FROM posts p
      JOIN users u ON u.id = p.user_id
      LEFT JOIN comments c ON c.post_id = p.id
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `);
    res.json({ posts });
  } catch (error) {
    console.error("Get posts error:", error);
    res.status(500).json({ message: "Could not fetch posts." });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const [posts] = await db.execute(`
      SELECT p.id, p.user_id, p.title, p.content, p.excerpt, p.category, p.created_at,
             u.name AS author_name
      FROM posts p JOIN users u ON u.id = p.user_id WHERE p.id = ?
    `, [req.params.id]);
    if (!posts.length) return res.status(404).json({ message: "Post not found." });

    const [comments] = await db.execute(`
      SELECT c.id, c.user_id, c.content, c.created_at, u.name AS author_name
      FROM comments c JOIN users u ON u.id = c.user_id
      WHERE c.post_id = ? ORDER BY c.created_at DESC
    `, [req.params.id]);
    res.json({ post: posts[0], comments });
  } catch (error) {
    console.error("Get post error:", error);
    res.status(500).json({ message: "Could not fetch post." });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content, excerpt = "", category = "General" } = req.body;
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "Title and content are required." });
    }
    const [result] = await db.execute(
      "INSERT INTO posts (user_id, title, content, excerpt, category) VALUES (?, ?, ?, ?, ?)",
      [req.user.id, title.trim(), content.trim(), excerpt.trim(), category]
    );
    const [rows] = await db.execute("SELECT id, title FROM posts WHERE id = ?", [result.insertId]);
    res.status(201).json({ message: "Post published.", post: rows[0] });
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ message: "Could not create post." });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { title, content, excerpt = "", category = "General" } = req.body;
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "Title and content are required." });
    }
    const [result] = await db.execute(
      "UPDATE posts SET title = ?, content = ?, excerpt = ?, category = ? WHERE id = ? AND user_id = ?",
      [title.trim(), content.trim(), excerpt.trim(), category, req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Post not found or you are not allowed to edit it." });
    res.json({ message: "Post updated successfully." });
  } catch (error) {
    console.error("Update post error:", error);
    res.status(500).json({ message: "Could not update post." });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM posts WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Post not found or you are not allowed to delete it." });
    res.json({ message: "Post deleted successfully." });
  } catch (error) {
    console.error("Delete post error:", error);
    res.status(500).json({ message: "Could not delete post." });
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const [posts] = await db.execute(`
      SELECT p.id, p.title, p.content, p.excerpt, p.category, p.created_at,
             COUNT(c.id) AS comment_count
      FROM posts p LEFT JOIN comments c ON c.post_id = p.id
      WHERE p.user_id = ? GROUP BY p.id ORDER BY p.created_at DESC
    `, [req.user.id]);
    res.json({ posts });
  } catch (error) {
    console.error("Get my posts error:", error);
    res.status(500).json({ message: "Could not fetch your posts." });
  }
};