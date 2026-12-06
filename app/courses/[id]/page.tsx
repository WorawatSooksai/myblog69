// app/courses/[id]/page.tsx
interface Course {
  name: string;
  desc: string;
  instructor: string;
}

// Record<string, Course> = object ที่ key เป็น string, value เป็น Course
const courseData: Record<string, Course> = {
  "0214321": {
    name: "Web App Design & Dev",
    desc: "Next.js + React + DB",
    instructor: "อ.สิรินดา",
  },
  "0214101": {
    name: "Programming Fundamentals",
    desc: "C/C++ พื้นฐาน",
    instructor: "อ.ประจํา",
  },
  "0214201": {
    name: "Data Structures",
    desc: "โครงสร้างข้อมูล",
    instructor: "อ.ประจํา",
  },
};
export const instant = false;
// ✨ TypeScript: กำหนด type ให้ params เป็น Promise
export default async function CourseDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ รอ unwrap ค่า id จาก params ก่อนนำไปใช้งาน
  const { id } = await params;

  const course = courseData[id];
  
  if (!course) {
    return (
      <main className="p-12">
        <h1 className="text-red-500">ไม่พบรายวิชา {id}</h1>
      </main>
    );
  }

  return (
    <main className="p-12">
      <p className="text-gray-500 mb-2">รหัสวิชา: {id}</p>
      <h1 className="text-3xl font-bold text-blue-900">{course.name}</h1>
      <p className="mt-4 text-gray-700">{course.desc}</p>
      <p className="mt-2 text-gray-500">ผู้สอน: {course.instructor}</p>
    </main>
  );
}