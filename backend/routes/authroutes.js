const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");


router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exist = await Student.findOne({ email });
  if (exist) return res.status(400).json("Email exists");

  const hash = await bcrypt.hash(password, 10);
  const user = new Student({ name, email, password: hash });
  await user.save();

  res.json("Registered Successfully");
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Student.findOne({ email });
  if (!user) return res.status(400).json("Invalid");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json("Invalid");

  const token = jwt.sign({ id: user._id }, "secretKey");
  res.json({ token });
});

module.exports = router;