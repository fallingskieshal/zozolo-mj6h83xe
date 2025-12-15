import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const uuid = request.nextUrl.searchParams.get("uuid");
  if (uuid === null) {
    return NextResponse.next({ status: 300 });
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/a/redirect/available?uuid=${uuid}`
    );

    const result = await response.json();

    console.log(uuid, result);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({
      available: false,
    });
  }
}
