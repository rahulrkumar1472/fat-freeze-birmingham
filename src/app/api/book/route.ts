import { NextResponse } from "next/server";
import { appendSubmission } from "@/lib/persistence";
import { sendNotificationEmail } from "@/lib/email";
import { bookingSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message ?? "Invalid booking form data.";
      return NextResponse.json({ message: issue }, { status: 400 });
    }

    const submission = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      ...parsed.data,
    };

    await appendSubmission("bookings.json", submission);

    const emailSent = await sendNotificationEmail({
      subject: `New Booking Request: ${submission.fullName}`,
      text: [
        `Name: ${submission.fullName}`,
        `Phone: ${submission.phone}`,
        `Email: ${submission.email}`,
        `Preferred area: ${submission.preferredArea}`,
        `Preferred date/time: ${submission.preferredDateTime}`,
        `Message: ${submission.message || "N/A"}`,
        `Received: ${submission.receivedAt}`,
      ].join("\n"),
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${submission.fullName}</p>
        <p><strong>Phone:</strong> ${submission.phone}</p>
        <p><strong>Email:</strong> ${submission.email}</p>
        <p><strong>Preferred area:</strong> ${submission.preferredArea}</p>
        <p><strong>Preferred date/time:</strong> ${submission.preferredDateTime}</p>
        <p><strong>Message:</strong> ${submission.message || "N/A"}</p>
        <p><strong>Received:</strong> ${submission.receivedAt}</p>
      `,
    });

    return NextResponse.json({ ok: true, emailSent });
  } catch (error) {
    console.error("Booking submission failed", error);
    return NextResponse.json({ message: "Booking submission failed." }, { status: 500 });
  }
}
