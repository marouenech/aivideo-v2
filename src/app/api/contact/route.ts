import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const form = await req.formData();
  // In real app, send email or store in DB.
  console.log("Contact submission", Object.fromEntries(form.entries()));
  return NextResponse.json({ ok: true });
}
