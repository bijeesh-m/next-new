
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string): boolean => {
    return href === "/admin"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        aria-expanded={mobileOpen}
        aria-controls="admin-sidebar"
        className="fixed left-4 top-4 z-30 rounded-lg
        bg-gray-900 p-2 text-white md:hidden"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={`
          fixed left-0 top-0 z-50 flex h-dvh w-64
          shrink-0 flex-col bg-gray-900 text-white
          transition-all duration-300
          md:sticky md:translate-x-0
          ${mobileOpen 
            ? "translate-x-0 visible" 
            : "-translate-x-full invisible md:visible"}
          ${collapsed ? "md:w-20" : "md:w-64"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center gap-3
          border-b border-gray-800 px-5">
          <div className="shrink-0 rounded-lg
            bg-indigo-600 p-2">
            <LayoutGrid size={22} />
          </div>

          <h1
            className={`whitespace-nowrap text-lg font-bold
              ${collapsed ? "md:hidden" : ""}`}
          >
            Admin Panel
          </h1>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="ml-auto md:hidden"
          >
            <X size={24} />
          </button>
        </div>

        {/* Desktop Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-24 hidden
          rounded-full border border-gray-700
          bg-gray-800 p-1 md:flex"
        >
          {collapsed ? (
            <ChevronRight size={16} />
          ) : (
            <ChevronLeft size={16} />
          )}
        </button>

        {/* Navigation */}
        <nav
          aria-label="Admin navigation"
          className="flex-1 space-y-2 overflow-y-auto px-3 py-6"
        >
          <p
            className={`mb-4 px-3 text-xs font-semibold
              uppercase tracking-wider text-gray-500
              ${collapsed ? "md:hidden" : ""}`}
          >
            Main Menu
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.title}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 rounded-lg
                  px-3 py-3 text-sm font-medium
                  transition-colors duration-200
                  ${collapsed ? "md:justify-center" : ""}
                  ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }
                `}
              >
                <Icon size={21} className="shrink-0" />

                <span
                  className={`whitespace-nowrap
                    ${collapsed ? "md:hidden" : ""}`}
                >
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-800 p-3">
          <form action="/api/logout" method="POST">
            <button
              type="submit"
              title="Logout"
              className={`flex w-full items-center gap-3
                rounded-lg px-3 py-3 text-sm font-medium
                text-red-400 transition-colors
                hover:bg-red-500/10
                ${collapsed ? "md:justify-center" : ""}`}
            >
              <LogOut size={21} className="shrink-0" />

              <span className={collapsed ? "md:hidden" : ""}>
                Logout
              </span>
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
