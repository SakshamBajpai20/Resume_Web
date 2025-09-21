
const jwt = require("jsonwebtoken");
const { users, getNextUserId } = require("../models/data");
const JWT_SECRET = process.env.JWT_SECRET || "supersecret_jwt_key_change_this";

// Signup
exports.signup = (req, res) => {
  const { email, password, name } = req.body;
  if (users[email]) return res.status(400).json({ message: "User already exists" });

  const id = getNextUserId();
  users[email] = { id, email, password, name };
  const token = jwt.sign({ email, id }, JWT_SECRET);
  res.json({ token });
};

// Login
exports.login = (req, res) => {
  const { email, password } = req.body;
  const user = users[email];
  if (!user || user.password !== password)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ email, id: user.id }, JWT_SECRET);
  res.json({ token });
};

// Get current user
exports.me = (req, res) => {
  const { id, email, name } = req.user;
  res.json({ id, email, name });
};

// Seed demo user
users["hire-me@anshumat.org"] = {
  id: getNextUserId(),
  email: "hire-me@anshumat.org",
  password: "HireMe@2025!",
  name: "Demo User",
};
