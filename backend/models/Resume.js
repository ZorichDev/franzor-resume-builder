import mongoose from "mongoose";
import { nanoid } from "nanoid";

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "Untitled Resume" },
    template: { type: String, default: "modern" },
    accentColor: { type: String, default: "#4f46e5" },
    font: { type: String, default: "Inter" },

    personalInfo: {
      fullName: { type: String, default: "" },
      jobTitle: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      website: { type: String, default: "" },
      summary: { type: String, default: "" },
      photoUrl: { type: String, default: "" },
    },

    socialLinks: [
      {
        platform: String,
        url: String,
      },
    ],

    experience: [
      {
        company: String,
        role: String,
        location: String,
        startDate: String,
        endDate: String,
        current: { type: Boolean, default: false },
        description: String,
      },
    ],

    education: [
      {
        school: String,
        degree: String,
        field: String,
        startDate: String,
        endDate: String,
        description: String,
      },
    ],

    projects: [
      {
        name: String,
        link: String,
        description: String,
      },
    ],

    skills: [{ name: String, level: { type: String, default: "Intermediate" } }],
    languages: [{ name: String, level: { type: String, default: "Fluent" } }],
    certificates: [{ name: String, issuer: String, date: String }],
    awards: [{ name: String, issuer: String, date: String }],
    interests: [{ type: String }],
    references: [{ name: String, relation: String, contact: String }],

    shareSlug: { type: String, unique: true, default: () => nanoid(8) },
    visibility: { type: String, enum: ["private", "public", "password"], default: "private" },
    sharePassword: { type: String, default: "" },

    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
