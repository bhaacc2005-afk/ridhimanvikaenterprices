import { NextResponse } from "next/server";

interface ContactRequestBody {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();

    // Basic validation
    if (!body.fullName || !body.email || !body.phone || !body.service || !body.message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Prepare log / dispatch payload
    const submission = {
      timestamp: new Date().toISOString(),
      fullName: body.fullName.trim(),
      company: (body.company || "Not Specified").trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      service: body.service,
      message: body.message.trim(),
    };

    console.log("=== NEW CORPORATE ENQUIRY RECEIVED ===");
    console.log(JSON.stringify(submission, null, 2));

    // If SMTP credentials exist in environment, an automated email can be dispatched here
    const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_FORM_EMAIL } = process.env;
    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
      // In production with credentials set, you can integrate nodemailer or Resend/SendGrid
      // For now, logged server-side and prepared for SMTP transport
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry successfully recorded. Our team will get in touch shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing enquiry submission:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

