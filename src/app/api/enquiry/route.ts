import { NextResponse } from "next/server";
import { appendSubmission } from "@/lib/persistence";
import { sendNotificationEmail } from "@/lib/email";
import { enquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message ?? "Invalid enquiry form data.";
      return NextResponse.json({ message: issue }, { status: 400 });
    }

    const submission = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      ...parsed.data,
    };

    await appendSubmission("enquiries.json", submission);

    const emailSent = await sendNotificationEmail({
      subject: `New Enquiry: ${submission.name}`,
      text: [
        `Name: ${submission.name}`,
        `Phone: ${submission.phone}`,
        `Email: ${submission.email}`,
        `Message: ${submission.message}`,
        `Received: ${submission.receivedAt}`,
      ].join("\n"),
      html: `
        <h2>New Enquiry</h2>
        <p><strong>Name:</strong> ${submission.name}</p>
        <p><strong>Phone:</strong> ${submission.phone}</p>
        <p><strong>Email:</strong> ${submission.email}</p>
        <p><strong>Message:</strong> ${submission.message}</p>
        <p><strong>Received:</strong> ${submission.receivedAt}</p>
      `,
    });

    return NextResponse.json({ ok: true, emailSent });
  } catch (error) {
    console.error("Enquiry submission failed", error);
    return NextResponse.json({ message: "Enquiry submission failed." }, { status: 500 });
  }
}
