export const HIDEABLE_PAGE_KEYS = [
  "dashboard",
  "transactions",
  "accounts",
  "categories",
  "recurring",
  "budgets",
  "tasks",
  "reminders",
  "notifications",
  "reports",
] as const;

export type HideablePageKey = (typeof HIDEABLE_PAGE_KEYS)[number];

export const HIDEABLE_PAGES: { key: HideablePageKey; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "transactions", label: "Transactions" },
  { key: "accounts", label: "Accounts" },
  { key: "categories", label: "Categories" },
  { key: "recurring", label: "Recurring" },
  { key: "budgets", label: "Budgets" },
  { key: "tasks", label: "Tasks" },
  { key: "reminders", label: "Reminders" },
  { key: "notifications", label: "Notifications" },
  { key: "reports", label: "Reports" },
];

export const DEFAULT_HIDDEN_PAGES: HideablePageKey[] = [
  "accounts",
  "categories",
  "recurring",
  "budgets",
  "tasks",
  "reminders",
  "notifications",
];

export function normalizeHiddenPages(value: unknown): HideablePageKey[] {
  if (!Array.isArray(value)) return [];
  return HIDEABLE_PAGE_KEYS.filter((key) => value.includes(key));
}

export function isFocusMode(hiddenPages: readonly string[]): boolean {
  return HIDEABLE_PAGE_KEYS.every((key) => hiddenPages.includes(key));
}
