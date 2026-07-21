import { Bot, Zap, GitBranch, Puzzle } from "lucide-react";

export const CAPABILITIES = [
  { key: "agents",       Icon: Bot,      color: "#A855F7" },
  { key: "automations",  Icon: Zap,      color: "#6366F1" },
  { key: "workflows",    Icon: GitBranch, color: "#8B5CF6" },
  { key: "integrations", Icon: Puzzle,   color: "#C084FC" },
] as const;
