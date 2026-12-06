"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button
      onClick={() => setCount((prev) => prev + 1)}
      className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
    >
      กดไปแล้ว {count} ครั้ง
    </button>
  );
}