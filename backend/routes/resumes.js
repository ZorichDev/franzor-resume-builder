import express from "express";
import Resume from "../models/Resume.js";
import { protect } from "../middleware/auth.js";
import { calculateResumeScore } from "../utils/scoring.js";
import { runAtsCheck } from "../utils/ats.js";
import { aiRewrite, aiTranslate, aiCoverLetter } from "../utils/ai.js";

const router = express.Router();

const FREE_PLAN_RESUME_LIMIT = 1;

// List all resumes for the logged-in user
router.get("/", protect, async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort({ updatedAt: -1 });
  res.json({ resumes });
});

// Create new resume
router.post("/", protect, async (req, res) => {
  const count = await Resume.countDocuments({ user: req.user._id });
  if (req.user.plan === "free" && count >= FREE_PLAN_RESUME_LIMIT) {
    return res.status(403).json({
      message: `Free plan is limited to ${FREE_PLAN_RESUME_LIMIT} resume. Upgrade to Premium for unlimited resumes.`,
    });
  }
  const resume = await Resume.create({ user: req.user._id, ...req.body });
  res.status(201).json({ resume });
});

// Get a single resume (owner)
router.get("/:id", protect, async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json({ resume });
});

// Update resume
router.put("/:id", protect, async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $set: req.body },
    { new: true }
  );
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json({ resume });
});

// Delete resume
router.delete("/:id", protect, async (req, res) => {
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json({ message: "Resume deleted" });
});

// Duplicate resume
router.post("/:id/duplicate", protect, async (req, res) => {
  const original = await Resume.findOne({ _id: req.params.id, user: req.user._id }).lean();
  if (!original) return res.status(404).json({ message: "Resume not found" });
  delete original._id;
  delete original.shareSlug;
  delete original.createdAt;
  delete original.updatedAt;
  const copy = await Resume.create({ ...original, title: `${original.title} (Copy)` });
  res.status(201).json({ resume: copy });
});

// Resume score
router.get("/:id/score", protect, async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  const result = calculateResumeScore(resume);
  resume.score = result.score;
  await resume.save();
  res.json(result);
});

// ATS checker
router.post("/:id/ats", protect, async (req, res) => {
  const { jobDescription } = req.body;
  if (!jobDescription) return res.status(400).json({ message: "jobDescription is required" });
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  const result = runAtsCheck(resume, jobDescription);
  res.json(result);
});

// AI: rewrite / grammar / shorten / expand / professional
router.post("/ai/rewrite", protect, async (req, res) => {
  const { text, mode } = req.body;
  if (!text) return res.status(400).json({ message: "text is required" });
  const result = await aiRewrite(text, mode);
  res.json({ result });
});

// AI: translate
router.post("/ai/translate", protect, async (req, res) => {
  const { text, targetLanguage } = req.body;
  if (!text || !targetLanguage) return res.status(400).json({ message: "text and targetLanguage are required" });
  const result = await aiTranslate(text, targetLanguage);
  res.json({ result });
});

// AI: cover letter
router.post("/:id/cover-letter", protect, async (req, res) => {
  const { jobDescription } = req.body;
  if (!jobDescription) return res.status(400).json({ message: "jobDescription is required" });
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  const letter = await aiCoverLetter(resume, jobDescription);
  res.json({ letter });
});

// Sharing settings
router.put("/:id/share", protect, async (req, res) => {
  const { visibility, sharePassword } = req.body;
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $set: { visibility, sharePassword: sharePassword || "" } },
    { new: true }
  );
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json({ resume });
});

// Public view by share slug (no auth)
router.get("/public/:slug", async (req, res) => {
  const resume = await Resume.findOne({ shareSlug: req.params.slug });
  if (!resume || resume.visibility === "private") {
    return res.status(404).json({ message: "Resume not found or not public" });
  }
  if (resume.visibility === "password") {
    const provided = req.query.password;
    if (provided !== resume.sharePassword) {
      return res.status(401).json({ message: "Password required", protected: true });
    }
  }
  resume.views += 1;
  await resume.save();
  res.json({ resume });
});

// Track a download
router.post("/:id/download", protect, async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $inc: { downloads: 1 } },
    { new: true }
  );
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json({ downloads: resume.downloads });
});

export default router;
