"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FiGrid,
  FiUsers,
  FiFileText,
  FiBarChart2,
  FiSettings,
  FiMenu,
  FiX,
  FiBell,
  FiSearch,
} from "react-icons/fi";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "#overview", icon: <FiGrid className="h-4 w-4" />, active: true },
  { label: "Citizens & Users", href: "#users", icon: <FiUsers className="h-4 w-4" /> },
  { label: "Service Requests", href: "#requests", icon: <FiFileText className="h-4 w-4" /> },
  { label: "Analytics", href: "#analytics", icon: <FiBarChart2 className="h-4 w-4" /> },
  { label: "Settings", href: "#settings", icon: <FiSettings className="h-4 w-4" /> },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="flex flex-1">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-dark-green text-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
            <Link href="/" className="text-lg font-bold tracking-tight">
              CivicPulse
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Close sidebar"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1 p-3" aria-label="Dashboard navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                aria-label="Open sidebar"
              >
                <FiMenu className="h-5 w-5" />
              </button>

              <div className="relative hidden w-72 sm:block md:w-80">
                <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search requests, IDs, or users..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#102454] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                aria-label="Notifications"
              >
                <FiBell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#e03a2f]" />
              </button>

              <div className="flex items-center gap-2.5 pl-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#102454] text-xs font-semibold text-white">
                  AD
                </div>
                <div className="hidden text-left md:block">
                  <p className="text-xs font-semibold text-slate-900">Admin User</p>
                  <p className="text-[11px] text-slate-500">Municipal Ops</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
