import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload?.enquiryType || !payload?.sourcePage || !payload?.values) {
    return NextResponse.json({ error: "Missing enquiry payload." }, { status: 400 });
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[Munch Cloud development enquiry]", {
      enquiryType: payload.enquiryType,
      sourcePage: payload.sourcePage,
      values: payload.values
    });
  }

  return NextResponse.json({
    ok: true,
    mode: "development",
    message: "Submission captured in development mode. Configure provider webhooks for production delivery."
  });
}
