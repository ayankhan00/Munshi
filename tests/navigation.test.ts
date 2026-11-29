import { describe, it, expect } from "vitest";
import {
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

  it("detects focus mode only when every hideable page is hidden", () => {
    expect(isFocusMode(HIDEABLE_PAGE_KEYS)).toBe(true);
    expect(isFocusMode(["accounts"])).toBe(false);
  });

  it("validates hidden pages through the settings schema", () => {
    expect(settingsSchema.parse({ hiddenPages: ["accounts", "budgets"] }).hiddenPages).toEqual([
      "accounts",
      "budgets",
    ]);
    expect(settingsSchema.safeParse({ hiddenPages: ["logout"] }).success).toBe(false);
  });
});
