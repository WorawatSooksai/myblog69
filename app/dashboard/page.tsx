// app/dashboard/page.tsx
import { Suspense } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { cookies } from "next/headers";
import {
  faHandsClapping,
  faCalendarDays,
  faUser,
  faIdCard,
  faBookOpen,
  faCircleInfo,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { findUserById } from "@/lib/users";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "หน้าแรก",
};

async function CurrentDate() {
  const formattedDate = new Date().toLocaleDateString("en-US", {
    timeZone: "Asia/Bangkok",
  });

  return <span>วันที่: {formattedDate}</span>;
}

// 1. แยกส่วนที่ต้องอ่าน cookies() และดึงข้อมูลผู้ใช้มาไว้ใน Component ย่อย
async function DashboardContent() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("session")?.value;

  if (!userId) {
    return (
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        ยังไม่ได้เข้าสู่ระบบ (ไม่พบ cookie session)
      </p>
    );
  }

  const user = await findUserById(userId);
  if (!user) {
    return (
      <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        ไม่พบผู้ใช้สำหรับ ID: {userId}
      </p>
    );
  }

  return (
    <>
      {/* Profile Card */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-base">
            <FontAwesomeIcon icon={faUser} className="w-4 text-blue-600" />
            <span className="text-slate-500">ชื่อ:</span>
            <strong className="font-semibold text-slate-900">
              {user.email}
            </strong>
          </div>

          <div className="flex items-center gap-3 text-base">
            <FontAwesomeIcon icon={faIdCard} className="w-4 text-blue-600" />
            <span className="text-slate-500">รหัสนิสิต:</span>
            <strong className="font-semibold text-slate-900">
              [รหัสนิสิต]
            </strong>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/80 px-4 py-3 text-sm font-medium text-blue-800">
          <FontAwesomeIcon icon={faCalendarDays} className="text-blue-600" />
          <CurrentDate />
        </div>
      </section>

      {/* Navigation Links */}
      <nav className="grid gap-3 sm:grid-cols-2" aria-label="เมนูด่วน">
        <Link
          href="/courses"
          className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 font-medium text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
        >
          <span className="flex items-center gap-3">
            <FontAwesomeIcon icon={faBookOpen} className="w-4 text-blue-600" />
            <span>รายวิชาของฉัน</span>
          </span>
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-xs text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
          />
        </Link>

        <Link
          href="/about"
          className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 font-medium text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
        >
          <span className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faCircleInfo}
              className="w-4 text-blue-600"
            />
            <span>เกี่ยวกับฉัน</span>
          </span>
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-xs text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
          />
        </Link>
      </nav>
    </>
  );
}

// 2. หน้าหลักแสดงส่วน Header แบบ Static ทันที และครอบส่วนข้อมูลผู้ใช้ด้วย <Suspense>
export default function Dashboard() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 px-6 py-12 text-slate-800">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            <FontAwesomeIcon
              icon={faHandsClapping}
              className="text-amber-500"
            />
            <span>สวัสดี Next.js + TypeScript!</span>
          </h1>
          <p className="text-sm text-slate-500">
            ยินดีต้อนรับสู่หน้าเริ่มต้นของโปรเจกต์
          </p>
        </header>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-sm text-slate-500 shadow-xs">
              กำลังโหลดข้อมูลผู้ใช้...
            </div>
          }
        >
          <DashboardContent />
        </Suspense>
      </div>
    </main>
  );
}