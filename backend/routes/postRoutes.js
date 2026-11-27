const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getAllPosts, getPostById, createPost, updatePost, deletePost, getMyPosts
} = require("../controllers/postController");
const { createComment } = require("../controllers/commentController");

router.get("/", getAllPosts);
router.get("/mine", protect, getMyPosts);
router.get("/:id", getPostById);
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);
router.post("/:postId/comments", protect, createComment);

module.exports = router;