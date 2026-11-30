export type TabId = "overview" | "experience" | "academics" | "skills" | "projects" | "timeline" | "contact";

export interface TabDef {
  id: TabId;
  name: string;
  /** Terminal-style mnemonic shown in the command palette */
  code: string;
  hint: string;
  aliases: string[];
}

export const TABS: TabDef[] = [
  { id: "overview", name: "Overview", code: "DES", hint: "About, fundamentals and news", aliases: ["home", "about", "me", "summary", "des"] },
  { id: "experience", name: "Experience", code: "EXP", hint: "Roles, internships and leadership", aliases: ["work", "jobs", "career", "positions", "exp"] },
  { id: "academics", name: "Academics", code: "EDU", hint: "Degrees, grades and certifications", aliases: ["education", "school", "college", "grades", "certs", "edu"] },
  { id: "skills", name: "Skills", code: "PORT", hint: "Holdings, allocation and growth", aliases: ["holdings", "stack", "tools", "port"] },
  { id: "projects", name: "Projects", code: "PROJ", hint: "Research, case studies and pitches", aliases: ["research", "work-samples", "proj"] },
  { id: "timeline", name: "Timeline", code: "GP", hint: "Milestones and annual returns", aliases: ["chart", "graph", "growth", "progress", "milestones", "gp"] },
  { id: "contact", name: "Contact", code: "MSG", hint: "Email, LinkedIn and resume", aliases: ["email", "hire", "message", "resume", "cv", "msg"] },
];

export function matchTabs(raw: string): TabDef[] {
  const q = raw.trim().toLowerCase();
  if (!q) return TABS;
  return TABS.filter(
    (t) =>
      t.code.toLowerCase().startsWith(q) ||
      t.name.toLowerCase().includes(q) ||
      t.hint.toLowerCase().includes(q) ||
      t.aliases.some((a) => a.startsWith(q)),
  );
}
