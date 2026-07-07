const STOPWORDS = new Set([
  "the", "and", "for", "with", "you", "your", "our", "are", "will", "have",
  "has", "that", "this", "from", "who", "job", "role", "work", "years",
  "experience", "team", "ability", "skills", "strong", "using", "able",
  "must", "plus", "etc", "any", "all", "can", "into", "such", "per", "not",
  "we", "in", "of", "to", "a", "an", "is", "on", "as", "be", "or", "at",
]);

const extractKeywords = (text) => {
  return Array.from(
    new Set(
      (text || "")
        .toLowerCase()
        .replace(/[^a-z0-9+.# ]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 2 && !STOPWORDS.has(w))
    )
  );
};

const resumeToText = (resume) => {
  const parts = [
    resume.personalInfo?.summary,
    resume.personalInfo?.jobTitle,
    ...(resume.experience || []).map((e) => `${e.role} ${e.description}`),
    ...(resume.skills || []).map((s) => s.name),
    ...(resume.projects || []).map((p) => `${p.name} ${p.description}`),
    ...(resume.education || []).map((e) => `${e.degree} ${e.field}`),
  ];
  return parts.filter(Boolean).join(" ");
};

export const runAtsCheck = (resume, jobDescription) => {
  const resumeKeywords = new Set(extractKeywords(resumeToText(resume)));
  const jobKeywords = extractKeywords(jobDescription);

  const uniqueJobKeywords = Array.from(new Set(jobKeywords));
  const matched = uniqueJobKeywords.filter((k) => resumeKeywords.has(k));
  const missing = uniqueJobKeywords.filter((k) => !resumeKeywords.has(k));

  const matchPercent = uniqueJobKeywords.length
    ? Math.round((matched.length / uniqueJobKeywords.length) * 100)
    : 0;

  // formatting heuristic checks
  const formattingIssues = [];
  if (!resume.personalInfo?.email) formattingIssues.push("Missing email in contact info");
  if (!resume.personalInfo?.phone) formattingIssues.push("Missing phone number");
  if ((resume.experience || []).length === 0) formattingIssues.push("No work experience listed");
  if ((resume.skills || []).length === 0) formattingIssues.push("No skills listed");

  return {
    matchPercent,
    matchedKeywords: matched.slice(0, 30),
    missingKeywords: missing.slice(0, 20),
    formattingIssues,
  };
};
