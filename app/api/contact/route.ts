import { withErrorHandling } from '@/lib/withErrorHandling';

import { createMessage, listMessages } from '@/lib/messageService';
// export async function GET() {
//  return Response.json({ messages: listMessages() });
// }
// export const POST = withErrorHandling(async (request) => {
// const body = await request.json();
// const saved = createMessage(body); // ไม่ต้ม่ ต้องมี try/catch เองแล้ว
//  return Response.json({ ok: true, item: saved }, { status: 201 });
// });

import { NextRequest, NextResponse } from 'next/server';
import { addMessage, getMessages } from '@/lib/messages'; // ปรับ path ให้ตรงกับไฟล์ model ของคุณ

export async function GET() {
  try {
    const messages = await getMessages();
    return NextResponse.json(messages);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = await addMessage({
      name: body.name,
      email: body.email,
      message: body.message,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create message' }, { status: 500 });
  }
}