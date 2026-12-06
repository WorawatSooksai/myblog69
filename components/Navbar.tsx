"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/courses", label: "รายวิชาของฉัน" },
  { href: "/posts", label: "บทความ" },
  { href: "/users", label: "ผู้ใช้" },
  { href: "/about", label: "เกี่ยวกับ" },
  { href: "/contact", label: "ติดต่อฉัน" },
  { href: "/calculator", label: "เครื่องคำนวน" },
];

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/logout", { method: "POST" });
      setIsOpen(false);
      router.push("/login");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        {/* โลโก้ + เมนูฝั่งซ้าย (Desktop) */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-xl font-bold text-white hover:text-blue-300 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            📝 My Blog
          </Link>

          <div className="hidden md:flex items-center gap-4 ml-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-blue-300 transition-colors text-sm lg:text-base"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* ปุ่มออกจากระบบ (Desktop) */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-400 px-3.5 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
              />
            </svg>
            <span>{isLoggingOut ? "กำลังออก..." : "ออกจากระบบ"}</span>
          </button>
        </div>

        {/* ปุ่ม Hamburger สำหรับ Mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "ปิดเมนู" : "เปิดเมนู"}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-blue-100 hover:bg-blue-800 hover:text-white transition-colors cursor-pointer"
        >
          {isOpen ? (
            /* ไอคอนปิด (X) */
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            /* ไอคอน Hamburger (ขีด 3 เส้น) */
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {/* เมนู Dropdown สำหรับ Mobile */}
      {isOpen && (
        <div className="md:hidden border-t border-blue-800 bg-blue-950/60 px-4 pt-3 pb-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-blue-800 hover:text-blue-200 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-2 mt-2 border-t border-blue-800">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-400 px-3.5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                />
              </svg>
              <span>{isLoggingOut ? "กำลังออก..." : "ออกจากระบบ"}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}