import { describe, it, expect } from "vitest";
import {
  DEFAULT_HIDDEN_PAGES,
  HIDEABLE_PAGE_KEYS,
  isFocusMode,
  normalizeHiddenPages,
} from "@/lib/navigation";
import { settingsSchema } from "@/lib/validation";

describe("navigation visibility", () => {
  it("keeps only known hideable page keys", () => {
    expect(normalizeHiddenPages(["accounts", "nope", "tasks", 4])).toEqual([
      "accounts",
      "tasks",
    ]);
  });

  it("hides extra pages by default but keeps core pages visible", () => {
    expect(DEFAULT_HIDDEN_PAGES).toEqual([
      "accounts",
      "categories",
      "recurring",
      "budgets",
      "tasks",
      "reminders",
      "notifications",
    ]);
    expect(DEFAULT_HIDDEN_PAGES).not.toContain("dashboard");
    expect(DEFAULT_HIDDEN_PAGES).not.toContain("transactions");
    expect(DEFAULT_HIDDEN_PAGES).not.toContain("reports");
  });

  it("detects focus mode only when every hideable page is hidden", () => {
    expect(isFocusMode(HIDEABLE_PAGE_KEYS)).toBe(true);
    expect(isFocusMode(DEFAULT_HIDDEN_PAGES)).toBe(false);
  });

  it("validates hidden pages through the settings schema", () => {
    expect(settingsSchema.parse({ hiddenPages: ["accounts", "budgets"] }).hiddenPages).toEqual([
      "accounts",
      "budgets",
    ]);
    expect(settingsSchema.safeParse({ hiddenPages: ["logout"] }).success).toBe(false);
  });
});
