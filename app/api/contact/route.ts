import { NextResponse } from "next/server";
import { Resend } from "resend";
export async function POST(req: Request) {
  const form = await req.formData();
  const name = String(form.get("name") || "");
  const email = String(form.get("email") || "");
  const subject = String(form.get("subject") || "New portfolio message");
  const message = String(form.get("message") || "");
  if (!name || !email || !message) {
    return new NextResponse("Missing fields", { status: 400 });
  }
  try {
    const resendKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO || process.env.CONTACT_EMAIL || "";
    if (!resendKey || !to) {
      console.log("Contact (no email configured):", { name, email, subject, message });
      return NextResponse.json({ ok: true });
    }
    const resend = new Resend(resendKey);
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return new NextResponse("Failed to send message", { status: 500 });
  }
}
