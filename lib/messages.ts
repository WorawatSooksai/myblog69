// export interface ContactMessage {
//   id: string;
//   name: string;
//   email: string;
//   message: string;
//   createdAt: string;
// }
// // เก็บใน memory ไปก่อน — Week 9 จะเปลี่ยนเป็น PostgreSQL + Prisma
// const messages: ContactMessage[] = [];
// export function addMessage(data: Omit<ContactMessage, "id" | "createdAt">) {
//   const item: ContactMessage = {
//     id: crypto.randomUUID(),
//     createdAt: new Date().toISOString(),
//     ...data,
//   };
//   messages.push(item);
//   return item;
// }
// export function getMessages() {
//   return messages;
// }
// export function updateMessage(id: string, updates: Partial<ContactMessage>) {
//  const index = messages.findIndex((m) => m.id === id);
//  if (index === -1) return null;


//  messages[index] = { ...messages[index], ...updates };
//  return messages[index];
// }

// export function deleteMessage(id: string) {
//  const index = messages.findIndex((m) => m.id === id);
//  if (index === -1) return false;
//  messages.splice(index, 1);
//  return true;
// }

import { prisma } from './prisma';

export async function addMessage(data: { name: string; email: string; message: string }) {
 return prisma.message.create({ data });
}
export async function getMessages() {
 return prisma.message.findMany({ orderBy: { createdAt: 'desc' } });
}
export async function updateMessage(id: string, updates: { message?: string }) {
 return prisma.message.update({ where: { id }, data: updates });
}
export async function deleteMessage(id: string) {
 return prisma.message.delete({ where: { id } });
}
export async function getMessageById(id: string) {
 return prisma.message.findUnique({ where: { id } });
}