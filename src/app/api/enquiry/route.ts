import { NextResponse } from "next/server";
import { site } from "@/lib/site";

type EnquiryBody = {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  material?: string;
  details?: string;
};

export async function POST(request: Request) {
  let body: EnquiryBody;

  try {
    body = (await request.json()) as EnquiryBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const projectType = body.projectType?.trim() ?? "";
  const material = body.material?.trim() ?? "";
  const details = body.details?.trim() ?? "";

  if (!name || !email || !projectType || !details) {
    return NextResponse.json(
      { ok: false, error: "Please complete the required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email." },
      { status: 400 },
    );
  }

  // Local / mock fallback: log enquiry until an email provider is bound.
  console.info("[SonaBuild enquiry]", {
    to: site.email,
    name,
    email,
    phone,
    projectType,
    material,
    details,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
