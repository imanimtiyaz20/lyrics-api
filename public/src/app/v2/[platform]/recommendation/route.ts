import { NextResponse } from "next/server";
import { SHUTDOWN_NOTICE } from "@/utils/shutdownNotice";

export async function GET() {
  return new NextResponse(SHUTDOWN_NOTICE, {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
