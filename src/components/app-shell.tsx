"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Repeat,
  PiggyBank,
  ListTodo,
  BellRing,
  BarChart3,
  Sparkles,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  Wallet,
  Landmark,
  Tags,
  Bell,
  type LucideIcon,
} from "lucide-react";
import { api, clearCache } from "@/lib/client-api";
import {
  applyTheme,
  isTheme,
  removeStoredTheme,
  setStoredTheme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";
import { normalizeHiddenPages, type HideablePageKey } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV: {
  href: string;
  label: string;
  icon: LucideIcon;
  key?: HideablePageKey;
}[] = [
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, key: "dashboard" },
  {
    href: "/transactions",
    label: "Transactions",
    icon: ArrowLeftRight,
    key: "transactions",
  },
  { href: "/accounts", label: "Accounts", icon: Landmark, key: "accounts" },
  { href: "/categories", label: "Categories", icon: Tags, key: "categories" },
  { href: "/recurring", label: "Recurring", icon: Repeat, key: "recurring" },
  { href: "/budgets", label: "Budgets", icon: PiggyBank, key: "budgets" },
  { href: "/tasks", label: "Tasks", icon: ListTodo, key: "tasks" },
  { href: "/calendar", label: "Reminders", icon: BellRing, key: "reminders" },
  { href: "/notifications", label: "Notifications", icon: Bell, key: "notifications" },
  { href: "/reports", label: "Reports", icon: BarChart3, key: "reports" },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

interface Me {
  email: string;
  name?: string | null;
  theme?: string;
  hiddenPages?: string[];
}

export default function AppShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user?: Me | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const chatPage = pathname === "/assistant";
  const [me, setMe] = useState<Me | null>(user ?? null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user) return;
    api<Me>("/api/me")
      .then(setMe)
      .catch(() => undefined);
  }, [user]);

  // The server preference wins for signed-in users (shared-device privacy).
  useEffect(() => {
    if (isTheme(me?.theme)) {
      setStoredTheme(me.theme);
      applyTheme(me.theme);
    }
  }, [me?.theme]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      removeStoredTheme();
      clearCache();
      router.push("/login");
    }
  }

  const hiddenPages = normalizeHiddenPages(user?.hiddenPages ?? me?.hiddenPages ?? []);

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {NAV.filter(({ key }) => !key || !hiddenPages.includes(key)).map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  const footer = (
    <div className="shrink-0 border-t border-border p-3">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="text-xs text-muted-foreground">Theme</span>
        <ThemeToggle initial={me?.theme} />
      </div>
      <div className="mb-2 truncate px-2 text-xs text-muted-foreground">
        {me?.name || me?.email || "…"}
      </div>
      <Button variant="outline" size="sm" className="w-full" onClick={logout}>
        <LogOut className="h-4 w-4" />
        Sign out
      </Button>
    </div>
  );

  return (
    <div
      className={cn(
        "bg-background",
        chatPage ? "flex h-dvh flex-col overflow-hidden" : "min-h-screen",
      )}
    >
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card md:flex print:hidden">
        <div className="flex h-16 items-center gap-2 border-b border-border px-5">
          <Wallet className="h-5 w-5" />
          <span className="font-semibold">Munshi</span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto py-4">{nav}</div>
        {footer}
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card px-4 md:hidden print:hidden">
        <div className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          <span className="font-semibold">Munshi</span>
        </div>
        <Button variant="ghost" size="sm" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {open ? "Close" : "Menu"}
        </Button>
      </header>

      {/* Mobile drawer */}
      {open ? (
        <div className="fixed inset-0 z-20 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col overflow-hidden border-r border-border bg-card pt-14">
            <div className="min-h-0 flex-1 overflow-y-auto py-4">{nav}</div>
            {footer}
          </aside>
        </div>
      ) : null}

      <main
        className={cn(
          "md:pl-64 print:pl-0",
          chatPage && "min-h-0 flex-1 overflow-hidden",
        )}
      >
        <div
          className={cn(
            "mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8 print:max-w-none print:px-0 print:py-0",
            chatPage && "h-full overflow-hidden",
          )}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
