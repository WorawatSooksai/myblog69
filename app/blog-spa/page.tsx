"use client";

import { useState, useEffect, Suspense } from "react";
import type { ExternalItem } from "@/lib/external";
import { useRouter, useSearchParams } from "next/navigation";

function BlogSpaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialSource: "products" | "news" =
    searchParams.get("source") === "news" ? "news" : "products";

  const [items, setItems] = useState<ExternalItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [source, setSource] = useState<"products" | "news">(initialSource);
  // ✅ 1. State เก็บคำค้นหาฝั่ง Client (ไม่เกี่ยวกับการ fetch ใหม่)
  const [searchTitle, setSearchTitle] = useState<string>("");

  function selectSource(nextSource: "products" | "news") {
    setSource(nextSource);
    router.replace(`/blog-spa?source=${nextSource}`);
  }

  // ✅ ดึงข้อมูลเฉพาะตอนเปลี่ยน source (Tab) เท่านั้น
  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    fetch(`/api/aggregate?source=${source}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("โหลดข้อมูลไม่สำเร็จ");
        return r.json();
      })
      .then((data: { external: ExternalItem[] }) => {
        setItems(data.external ?? []);
        setIsLoading(false);
      })
      .catch((err) => {
        if ((err as Error).name !== "AbortError") {
          console.error(err);
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [source]);

  // ✅ 2. กรองฝั่ง Client จาก items ที่มีอยู่แล้วตาม title
  const normalizedQuery = searchTitle.trim().toLowerCase();
  const filteredItems = normalizedQuery
    ? items.filter((item) =>
        item.title.toLowerCase().includes(normalizedQuery)
      )
    : items;

  // ✅ 3. จัดการ keydown บนช่องกรอง title
  function handleTitleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setSearchTitle("");
    } else if (e.key === "Enter") {
      e.preventDefault();
      // กรองแบบเรียลไทม์ผ่าน state อยู่แล้ว กด Enter เพื่อยืนยัน/กัน submit ฟอร์มได้ทันที
    }
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">
        🧩 Blog Aggregator (SPA)
      </h1>

      {/* แถบ Tab Products / News */}
      <div className="inline-flex gap-2 border-b border-gray-200 pb-2 mb-4">
        
        <button
          type="button" 
          onClick={() => selectSource("products")}
          className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-blue-900 hover:text-white ${
            source === "products"
              ? "bg-blue-100 text-blue-900"
              : "bg-transparent text-gray-600"
          }`}
        >
          Products
        </button>

        <button
          type="button"
          onClick={() => selectSource("news")}
          className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-blue-900 hover:text-white ${
            source === "news"
              ? "bg-blue-100 text-blue-900"
              : "bg-transparent text-gray-600"
          }`}
        >
          News
        </button>
      </div>

      {/* ✅ 4. ช่อง Input กรอง title อยู่ใต้ Tab (กรองฝั่ง Client ไม่ fetch ใหม่) */}
      <div className="mb-6 flex items-center gap-2 max-w-md">
        <input
          type="text"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          onKeyDown={handleTitleKeyDown}
          placeholder="กรองตาม title (กด Esc เพื่อล้าง)..."
          aria-label="กรองตาม title"
          className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-800 focus:border-blue-600 focus:outline-none"
        />
        {searchTitle && (
          <button
            type="button"
            onClick={() => setSearchTitle("")}
            className="cursor-pointer rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
          >
            ล้าง
          </button>
        )}
      </div>

      {isLoading ? (
        <p className="text-gray-400">กำลังโหลด...</p>
      ) : filteredItems.length === 0 ? (
        <p className="text-gray-500">
          ไม่พบรายการที่ตรงกับ &ldquo;{searchTitle}&rdquo;
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="p-4 bg-white rounded-lg border">
              <h2 className="font-bold text-blue-800">{item.title}</h2>
              <p className="text-gray-500 text-sm">{item.subtitle}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function BlogSpaPage() {
  return (
    <Suspense fallback={<p className="p-8 text-gray-400">กำลังโหลด...</p>}>
      <BlogSpaContent />
    </Suspense>
  );
}