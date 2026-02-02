const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const auth = require('../middleware/auth');

// Save or Update Resume (protected route)
router.post('/', auth, async (req, res) => {
  try {
    const { id, ...data } = req.body;
    data.userId = req.user.id; // Associate with authenticated user
    let resume;
    if (id) {
      resume = await Resume.findByIdAndUpdate(id, data, { new: true });
    } else {
      resume = new Resume(data);
      await resume.save();
    }
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Get All Resumes for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;