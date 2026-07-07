const ACTION_VERBS = [
  "led", "built", "developed", "designed", "improved", "created", "launched",
  "managed", "increased", "reduced", "optimized", "implemented", "delivered",
  "architected", "automated", "streamlined", "spearheaded", "mentored",
  "resolved", "engineered", "deployed", "collaborated", "analyzed",
];

const getExperienceText = (resume) =>
  (resume.experience || []).map((e) => e.description || "").join(" ");

export const calculateResumeScore = (resume) => {
  const suggestions = [];
  let score = 0;
  const maxScore = 100;
  const weights = {
    length: 10,
    sections: 20,
    achievements: 15,
    numbers: 15,
    actionVerbs: 15,
    formatting: 10,
    keywords: 15,
  };

  // 1. Length check (summary + experience descriptions)
  const totalWords = (
    (resume.personalInfo?.summary || "") + " " + getExperienceText(resume)
  ).trim().split(/\s+/).filter(Boolean).length;

  if (totalWords >= 80 && totalWords <= 600) {
    score += weights.length;
  } else if (totalWords > 0) {
    score += weights.length * 0.5;
    suggestions.push(
      totalWords < 80
        ? "Add more detail — your resume content is quite short."
        : "Consider trimming your resume — it may be too long."
    );
  } else {
    suggestions.push("Add a summary and experience descriptions.");
  }

  // 2. Required sections present
  const requiredSections = ["personalInfo", "experience", "education", "skills"];
  const missing = requiredSections.filter((s) => {
    const val = resume[s];
    if (Array.isArray(val)) return val.length === 0;
    return !val || !val.fullName && s === "personalInfo";
  });
  const sectionScore = ((requiredSections.length - missing.length) / requiredSections.length) * weights.sections;
  score += sectionScore;
  if (missing.length) {
    suggestions.push(`Missing or incomplete sections: ${missing.join(", ")}`);
  }

  // 3. Achievements / measurable outcomes (look for numbers or % in experience)
  const expText = getExperienceText(resume);
  const hasNumbers = /\d/.test(expText);
  if (hasNumbers) {
    score += weights.numbers;
  } else {
    suggestions.push("Add measurable achievements (e.g. numbers, percentages, metrics).");
  }

  // 4. Action verbs
  const lowerExp = expText.toLowerCase();
  const verbHits = ACTION_VERBS.filter((v) => lowerExp.includes(v)).length;
  if (verbHits >= 3) {
    score += weights.actionVerbs;
  } else if (verbHits > 0) {
    score += weights.actionVerbs * 0.5;
    suggestions.push("Use more strong action verbs (e.g. led, built, improved, optimized).");
  } else {
    suggestions.push("Use more action verbs to start your bullet points.");
  }

  // 5. Achievements section proxy - certificates/awards presence
  const hasExtras = (resume.certificates?.length || 0) + (resume.awards?.length || 0) > 0;
  if (hasExtras) {
    score += weights.achievements;
  } else {
    score += weights.achievements * 0.3;
    suggestions.push("Include certifications or awards if you have them.");
  }

  // 6. Formatting basics - consistent dates, no empty entries
  const hasEmptyExperience = (resume.experience || []).some((e) => !e.role || !e.company);
  if (!hasEmptyExperience && (resume.experience || []).length > 0) {
    score += weights.formatting;
  } else {
    suggestions.push("Make sure every experience entry has a role and company.");
  }

  // 7. Keyword variety (unique skill count as a proxy)
  const skillCount = (resume.skills || []).length;
  if (skillCount >= 6) {
    score += weights.keywords;
  } else {
    score += weights.keywords * (skillCount / 6);
    suggestions.push("Tailor keywords to the job — add more relevant skills.");
  }

  const finalScore = Math.max(0, Math.min(maxScore, Math.round(score)));

  return {
    score: finalScore,
    suggestions: suggestions.length ? suggestions : ["Great job! Your resume covers the key basics well."],
  };
};
