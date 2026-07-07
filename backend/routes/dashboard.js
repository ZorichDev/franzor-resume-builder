import express from "express";
import Resume from "../models/Resume.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort({ updatedAt: -1 });
  const totalDownloads = resumes.reduce((sum, r) => sum + (r.downloads || 0), 0);
  const totalViews = resumes.reduce((sum, r) => sum + (r.views || 0), 0);
  const avgScore = resumes.length
    ? Math.round(resumes.reduce((sum, r) => sum + (r.score || 0), 0) / resumes.length)
    : 0;

  res.json({
    recentResumes: resumes.slice(0, 5),
    totalResumes: resumes.length,
    totalDownloads,
    totalViews,
    avgScore,
    plan: req.user.plan,
  });
});

export default router;
