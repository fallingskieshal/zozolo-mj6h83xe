import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const uuid = searchParams.get("uuid");
  if (!uuid) {
    return NextResponse.json({ error: "UUID is required" }, { status: 400 });
  }

  const response = await fetch(
    `${process.env.API_URL}/m/payload?uuid=${uuid}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        copied_after: 0,
      }),
    }
  );

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to send metrics to the server" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
