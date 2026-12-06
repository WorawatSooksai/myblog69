// import * as MessageModel from "./messages";
// import type { ContactMessage } from "@/lib/messages";
// export type MessageUpdateInput = Partial<
//   Pick<ContactMessage, "name" | "email" | "message">
// >;
// export function createMessage(data: {
//   id: string;
//   name: string;
//   email: string;
//   message: string;
// }) {
//   if (!data.name || !data.email || !data.message) {
//     throw new Error("ข้อมูลไม่ครบ");
//   }
//   return MessageModel.addMessage(data);
// }
// export function listMessages() {
//   return MessageModel.getMessages();
// }
// export function getMessageById(id: string) {
//   return MessageModel.getMessages().find((m) => m.id === id) ?? null;
// }
// export function editMessage(id: string, updates: MessageUpdateInput) {
//   if (updates.message !== undefined && updates.message.trim() === "") {
//     throw new Error("ข้อความห้ามเป็นค่าว่าง");
//   }

//   return MessageModel.updateMessage(id, updates);
// }
// export function removeMessage(id: string) {
//   return MessageModel.deleteMessage(id); 
// }

import * as MessageModel from "./messages";


export async function createMessage(data: { name: string; email: string; message: string }) {
 if (!data.name || !data.email || !data.message) throw new Error('ข้อมูลไม่ครบ');
 return MessageModel.addMessage(data); // ← ต้อง await ตาม (ดูใน route.ts)
}
export async function listMessages() {
 return MessageModel.getMessages();
}
// export async function editMessage(id: string, updates: object) {
//  try {
//  return await MessageModel.updateMessage(id, updates);
//  } catch (err) {
//  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
//  return null; // ให้Controller เดิมตอบ 404 เหมือน Week 8
//  }
//  throw err;
//  }
// }
