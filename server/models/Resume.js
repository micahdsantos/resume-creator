const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
    summary: String,
    profileImage: String // Base64 encoded image
  },
  education: [{ school: String, degree: String, year: String }],
  experience: [{ company: String, role: String, duration: String, description: String }],
  skills: [String],
  projects: [{ title: String, link: String, description: String }],
}, { timestamps: true });

module.exports = mongoose.model('Resume', ResumeSchema);