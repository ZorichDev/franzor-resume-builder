export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");

export const dateRange = (start, end, current) => {
  if (!start && !end) return "";
  return `${start || ""} — ${current ? "Present" : end || ""}`;
};
