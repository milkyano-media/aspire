import { NextRequest, NextResponse } from "next/server";
import { createContact, createOpportunity } from "@/lib/ghl";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const nameParts = body.name.trim().split(" ");

    const contact = await createContact({
      firstName: nameParts[0],
      lastName: nameParts.slice(1).join(" "),
      email: body.email,
      phone: body.phone,
      city: body.city,
    });

    const contactId = contact.contact?.id;

    if (!contactId) {
      throw new Error("Failed to create contact.");
    }

    await createOpportunity({
      contactId,
      name: `${body.name} - Consultation`,
    });

    return NextResponse.json({
      success: true,
      contactId,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}