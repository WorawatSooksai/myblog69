// app/users/page.tsx
import { Suspense } from "react";
// import { Counter } from "@/components/Counter";
import LikeButton from "@/components/LikeButton";

// ✨ TypeScript: กำหนด interface ให้ข้อมูลจาก API
interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

// 1. แยกส่วนที่ fetch ข้อมูลแบบ Dynamic ออกมาเป็น Component ย่อย
async function UsersContent() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  const users: User[] = await res.json();

  return (
    <>
      <h1 className="text-3xl font-bold text-blue-900 mb-6">
        👥 Users ({users.length} คน)
      </h1>
      {/* <div>
        <Counter />
      </div> */}

      <div className="grid grid-cols-1 gap-4 max-w-2xl">
        {users.map((user: User) => (
          <div
            key={user.id}
            className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm"
          >
            <div className="flex justify-between">
              <div>
                <h2 className="font-bold text-blue-800">{user.name}</h2>
                <p className="text-gray-500 text-sm">{user.email}</p>
                <p className="text-gray-400 text-xs">{user.company.name}</p>
              </div>
              <LikeButton />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// 2. หน้าหลักครอบด้วย <Suspense> เพื่อไม่ให้บล็อกการ Prerender
export default function UsersPage() {
  return (
    <main className="p-12">
      <Suspense
        fallback={
          <p className="text-gray-500 text-lg">กำลังโหลดข้อมูลผู้ใช้งาน...</p>
        }
      >
        <UsersContent />
      </Suspense>
    </main>
  );
}