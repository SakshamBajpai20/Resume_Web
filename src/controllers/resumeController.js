const { resumes, getNextResumeId } = require("../models/data");

// Create resume
exports.createResume = (req, res) => {
  const userId = req.user.id;
  const { personal, education, experience, skills } = req.body;

  const newResume = {
    id: getNextResumeId(),
    personal,
    education,
    experience,
    skills,
  };

  if (!resumes[userId]) resumes[userId] = [];
  resumes[userId].push(newResume);

  res.json(newResume);
};

// Get all resumes for user
exports.getResumes = (req, res) => {
  const userId = req.user.id;
  res.json(resumes[userId] || []);
};

// Update resume
exports.updateResume = (req, res) => {
  const userId = req.user.id;
  const resumeId = parseInt(req.params.id);
  const userResumes = resumes[userId] || [];
  const resume = userResumes.find((r) => r.id === resumeId);
  if (!resume) return res.status(404).json({ message: "Resume not found" });

  Object.assign(resume, req.body);
  res.json(resume);
};

// Delete resume
exports.deleteResume = (req, res) => {
  const userId = req.user.id;
  const resumeId = parseInt(req.params.id);
  if (!resumes[userId]) return res.status(404).json({ message: "Resume not found" });

  resumes[userId] = resumes[userId].filter((r) => r.id !== resumeId);
  res.json({ message: "Resume deleted" });
};
