// import { getMessageById , editMessage , removeMessage } from "@/lib/messageService";
// export async function GET(
//   request: Request,
//   context: { params: Promise<{ id: string }> },
// ) {
//   const { id } = await context.params;
//   const message = await getMessageById(id); // รองรับทั้ง sync และ async

//   if (!message) {
//     return Response.json(
//       { error: "ไม่พบข้อความนี้", requestedId: id },
//       { status: 404 },
//     );
//   }

//   return Response.json({ message });
// }
// export async function PATCH(
//   request: Request,
//   context: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await context.params;
//     const updates = await request.json();
//     const updated = await editMessage(id, updates);

    

//     if (!updated) {
//       return Response.json(
//         { error: 'ไม่พบข้อความนี้', requestedId: id },
//         { status: 404 }
//       );
//     }

//     return Response.json({ ok: true, item: updated });
//   } catch (err) {
//     return Response.json(
//       { error: 'ข้อมูล JSON ไม่ถูกต้องหรือเกิดข้อผิดพลาดที่เซิร์ฟเวอร์' },
//       { status: 400 }
//     );
//   }
// }

// export async function DELETE(
//  request: Request,
//  context: { params: Promise<{ id: string }> }
// ) {

//   const { id } = await context.params;
//   const deleted = await removeMessage(id);
//  if (!deleted) {
//  return Response.json({ error: 'ไม่พบข้อความนี้' }, { status: 404 });
//  }
//  return Response.json({ ok: true }, { status: 200 });
// }
import { prisma } from '@/lib/prisma';

export async function getMessageById(id: string) {
 return prisma.message.findUnique({ where: { id } });
}

