const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

function createToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const [existing] = await db.execute("SELECT id FROM users WHERE email = ?", [email.toLowerCase()]);
    if (existing.length) return res.status(409).json({ message: "An account with this email already exists." });

    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await db.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name.trim(), email.toLowerCase().trim(), hashedPassword]
    );
    const user = { id: result.insertId, name: name.trim(), email: email.toLowerCase().trim() };
    res.status(201).json({ message: "Account created successfully.", user, token: createToken(user) });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error while creating account." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });

    const [rows] = await db.execute(
      "SELECT id, name, email, password FROM users WHERE email = ?",
      [email.toLowerCase().trim()]
    );
    if (!rows.length) return res.status(401).json({ message: "Invalid email or password." });

    const userRow = rows[0];
    const valid = await bcrypt.compare(password, userRow.password);
    if (!valid) return res.status(401).json({ message: "Invalid email or password." });

    const user = { id: userRow.id, name: userRow.name, email: userRow.email };
    res.json({ message: "Login successful.", user, token: createToken(user) });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error while logging in." });
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};