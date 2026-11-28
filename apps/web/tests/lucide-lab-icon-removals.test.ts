import { describe, expect, it } from "vitest";

import * as lucideIcons from "lucide-react";

const iconExports = lucideIcons as Record<string, unknown>;

const appIconNames = [
  "AlertCircle",
  "ArchiveArrowUp",
  "CheckCircle2",
  "ExternalLink",
  "Filter",
  "GitBranch",
  "Loader2",
  "LogOut",
  "MessageSquare",
  "RefreshCcw",
  "Search",
  "SearchCheck",
  "ShieldCheck",
  "Sparkles",
  "Tags"
];

const addedIconNames = ["MailSend"];

const removedLabIconNames = [
  "Burger",
  "CardCredit",
  "Football",
  "PacManGhost"
];

describe("lucide-react 1.83 icon exports", () => {
  it("keeps the icons the web app imports, exposes the new icons, and leaves the retired lab icons out", () => {
    for (const name of [...appIconNames, ...addedIconNames]) {
      expect(iconExports[name], `expected ${name} to be exported`).toBeDefined();
    }

    for (const name of removedLabIconNames) {
      expect(
        iconExports[name],
        `expected the retired lab icon ${name} to be absent`
      ).toBeUndefined();
    }
  });
});
