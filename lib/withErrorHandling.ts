type Handler = (req: Request, ctx: any) => Promise<Response>;
export function withErrorHandling(handler: Handler): Handler {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      console.error("API Error:", err); // log ไว้ debug
      return Response.json(
        { error: "เกิดข้อข้อผิดผิดพลาดที่ไม่คาดคิด" },
        { status: 500 },
      );
    }
  };
}
