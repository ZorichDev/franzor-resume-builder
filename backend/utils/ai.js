// Uses OpenAI if OPENAI_API_KEY is set in .env, otherwise falls back to a
// rule-based rewriter so the app is fully functional out of the box.

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

const callOpenAI = async (systemPrompt, userPrompt) => {
  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.6,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI error: ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
};

const ACTION_VERB_MAP = {
  built: "Developed",
  made: "Created",
  did: "Executed",
  worked: "Collaborated",
  helped: "Supported",
  fixed: "Resolved",
  wrote: "Authored",
  used: "Utilized",
};

// Rule-based fallback so features work with zero configuration.
const fallbackRewrite = (text, mode) => {
  let result = text.trim();
  if (!result) return result;

  Object.entries(ACTION_VERB_MAP).forEach(([weak, strong]) => {
    const re = new RegExp(`\\b${weak}\\b`, "gi");
    result = result.replace(re, strong);
  });

  switch (mode) {
    case "grammar":
      result = result.charAt(0).toUpperCase() + result.slice(1);
      if (!/[.!?]$/.test(result)) result += ".";
      break;
    case "shorten":
      result = result.split(/(?<=[.!?])\s+/).slice(0, 1).join(" ");
      break;
    case "expand":
      result = `${result} This involved close collaboration with cross-functional teams, resulting in measurable improvements to performance and user experience.`;
      break;
    case "professional":
      result = `${result}`.replace(/\bgot\b/gi, "achieved").replace(/\bstuff\b/gi, "responsibilities");
      break;
    case "rewrite":
    default:
      if (!/^(developed|led|built|designed|created|implemented|managed|engineered|delivered)/i.test(result)) {
        result = `Developed ${result.charAt(0).toLowerCase()}${result.slice(1)}`;
      }
      break;
  }
  if (!/[.!?]$/.test(result)) result += ".";
  return result;
};

export const aiRewrite = async (text, mode = "rewrite") => {
  const prompts = {
    rewrite: "Rewrite the following resume bullet point to be more impactful, using strong action verbs and a professional tone. Keep it to one sentence. Return only the rewritten text.",
    grammar: "Fix the grammar and spelling in the following resume text. Return only the corrected text.",
    shorten: "Shorten the following resume text to be more concise while keeping the key information. Return only the shortened text.",
    expand: "Expand the following resume bullet point with more detail and impact, staying realistic. Return only the expanded text.",
    professional: "Rewrite the following resume text in a more professional, polished tone. Return only the rewritten text.",
  };

  if (process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(prompts[mode] || prompts.rewrite, text);
    } catch (err) {
      console.error("AI rewrite fell back to rule-based:", err.message);
      return fallbackRewrite(text, mode);
    }
  }
  return fallbackRewrite(text, mode);
};

export const aiTranslate = async (text, targetLanguage) => {
  if (process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(
        `Translate the following resume text into ${targetLanguage}. Return only the translation.`,
        text
      );
    } catch (err) {
      console.error("AI translate failed:", err.message);
    }
  }
  return `[Translation to ${targetLanguage} requires an OPENAI_API_KEY set on the server] ${text}`;
};

export const aiCoverLetter = async (resume, jobDescription) => {
  const name = resume.personalInfo?.fullName || "Candidate";
  const title = resume.personalInfo?.jobTitle || "the role";
  const topSkills = (resume.skills || []).slice(0, 5).map((s) => s.name).join(", ");
  const topExperience = (resume.experience || [])[0];

  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = `Write a professional, concise cover letter (3-4 paragraphs) for ${name}, who is a ${title}.
Their key skills: ${topSkills}.
Most recent role: ${topExperience ? `${topExperience.role} at ${topExperience.company}` : "N/A"}.
Job description to tailor the letter to:
"""${jobDescription}"""
Return only the cover letter text, no subject line.`;
      return await callOpenAI("You are an expert resume and cover letter writer.", prompt);
    } catch (err) {
      console.error("AI cover letter fell back to template:", err.message);
    }
  }

  // Fallback template-based cover letter
  return `Dear Hiring Manager,

I am writing to express my interest in the ${title} position. With hands-on experience in ${topSkills || "a range of relevant skills"}, I am confident I can contribute meaningfully to your team.

${topExperience ? `In my most recent role as ${topExperience.role} at ${topExperience.company}, I ${(topExperience.description || "delivered strong results and grew professionally").toLowerCase()}` : "Throughout my career, I have consistently delivered strong results and grown professionally."} I am particularly drawn to this opportunity because it aligns closely with my skills and career goals.

I would welcome the chance to discuss how my background, skills, and enthusiasm can contribute to your team's success.

Sincerely,
${name}`;
};
