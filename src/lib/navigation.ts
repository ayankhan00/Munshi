export const HIDEABLE_PAGE_KEYS = [
  "accounts",
  "categories",
  "recurring",
  "budgets",
  "tasks",
  "reminders",
] as const;

export type HideablePageKey = (typeof HIDEABLE_PAGE_KEYS)[number];

export const HIDEABLE_PAGES: { key: HideablePageKey; label: string }[] = [
  { key: "accounts", label: "Accounts" },
  { key: "categories", label: "Categories" },
  { key: "recurring", label: "Recurring" },
  { key: "budgets", label: "Budgets" },
  { key: "tasks", label: "Tasks" },
  { key: "reminders", label: "Reminders" },
];

export function normalizeHiddenPages(value: unknown): HideablePageKey[] {
  if (!Array.isArray(value)) return [];
  return HIDEABLE_PAGE_KEYS.filter((key) => value.includes(key));
}

export function isFocusMode(hiddenPages: readonly string[]): boolean {
  return HIDEABLE_PAGE_KEYS.every((key) => hiddenPages.includes(key));
}
