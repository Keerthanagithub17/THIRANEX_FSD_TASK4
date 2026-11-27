const db = require("../config/db");

exports.createComment = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ message: "Comment cannot be empty." });
    const [posts] = await db.execute("SELECT id FROM posts WHERE id = ?", [req.params.postId]);
    if (!posts.length) return res.status(404).json({ message: "Post not found." });

    const [result] = await db.execute(
      "INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)",
      [req.params.postId, req.user.id, content.trim()]
    );
    res.status(201).json({ message: "Comment added.", commentId: result.insertId });
  } catch (error) {
    console.error("Create comment error:", error);
    res.status(500).json({ message: "Could not add comment." });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM comments WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Comment not found or you are not allowed to delete it." });
    res.json({ message: "Comment deleted." });
  } catch (error) {
    console.error("Delete comment error:", error);
    res.status(500).json({ message: "Could not delete comment." });
  }
};