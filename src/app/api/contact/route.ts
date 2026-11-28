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

    // Validation
    if (!body.fullName?.trim() || !body.email?.trim() || !body.phone?.trim() || !body.service?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Phone, Service, Message)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Clean phone number: must have at least 10 digits
    const digits = body.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const referenceId = `RME-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const submission = {
      referenceId,
      timestamp: new Date().toISOString(),
      fullName: body.fullName.trim(),
      company: (body.company || "Individual / Not Specified").trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      service: body.service.trim(),
      message: body.message.trim(),
    };

    console.log("=== NEW BUSINESS ENQUIRY RECORDED ===");
    console.log(JSON.stringify(submission, null, 2));

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Your enquiry has been received successfully. Our managing partners will contact you promptly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing enquiry submission:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again or reach out to us directly via WhatsApp/Phone." },
      { status: 500 }
    );
  }
}
