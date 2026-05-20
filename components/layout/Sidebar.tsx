"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  PiggyBank,
  LineChart,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Expenses",
    href: "/expenses",
    icon: Receipt,
  },
  {
    label: "Budgets",
    href: "/budgets",
    icon: BarChart3,
  },
  {
    label: "Savings",
    href: "/savings",
    icon: PiggyBank,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: LineChart,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "relative flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out",
          collapsed ? "w-18" : "w-55"
        )}
      >
        {/* Logo / Brand */}
        <div
          className={cn(
            "flex h-16 items-center px-4 overflow-hidden",
            collapsed ? "justify-center" : "justify-start"
          )}
        >
          {collapsed ? (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#006A61] text-white font-bold text-sm select-none">
              ZF
            </div>
          ) : (
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-[15px] tracking-tight text-slate-900">
                Ziery Finance
              </span>
              <span className="text-[10px] tracking-widest text-slate-400 uppercase">
                No Drama. Just Data.
              </span>
            </div>
          )}
        </div>

        <Separator className="bg-slate-100" />

        {/* Collapse toggle */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3.5 top-17 z-10 h-7 w-7 rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5 text-slate-500" />
          )}
        </Button>

        {/* Main nav */}
        <nav className="flex flex-1 flex-col gap-1 p-3 pt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return collapsed ? (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-9 w-full items-center justify-center rounded-lg transition-colors",
                      isActive
                        ? "bg-[#006A61]/20 text-[#006A61]"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="text-xs">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#006A61]/20 text-[#006A61]"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                )}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#006A61]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom items */}
        <div className="flex flex-col gap-1 p-3 pb-5">
          <Separator className="mb-3 bg-slate-100" />

          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex h-9 w-full items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500">
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" className="text-xs">
                Sign out
              </TooltipContent>
            </Tooltip>
          ) : (
            <button className="flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500">
              <LogOut className="h-4.5 w-4.5 shrink-0" />
              <span>Sign out</span>
            </button>
          )}
        </div>
      </aside>
    </TooltipProvider>
  );
}