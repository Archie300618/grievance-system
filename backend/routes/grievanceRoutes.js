const router = require("express").Router();
const Grievance = require("../models/Grievance");
const auth = require("../middleware/auth");

// Create
router.post("/grievances", auth, async (req, res) => {
  const grievance = new Grievance({ ...req.body, student: req.user });
  await grievance.save();
  res.json(grievance);
});

// Get All
router.get("/grievances", auth, async (req, res) => {
  const data = await Grievance.find({ student: req.user });
  res.json(data);
});

// Get One
router.get("/grievances/:id", auth, async (req, res) => {
  res.json(await Grievance.findById(req.params.id));
});

// Update
router.put("/grievances/:id", auth, async (req, res) => {
  res.json(await Grievance.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// Delete
router.delete("/grievances/:id", auth, async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

// Search
router.get("/grievances/search", auth, async (req, res) => {
  const { title } = req.query;
  const data = await Grievance.find({
    title: { $regex: title, $options: "i" },
    student: req.user
  });
  res.json(data);
});

module.exports = router;