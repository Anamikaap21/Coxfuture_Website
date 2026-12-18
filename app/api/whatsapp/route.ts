import { NextResponse } from "next/server";

export interface WhatsAppAlertPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export async function sendWhatsAppAlert(payload: WhatsAppAlertPayload): Promise<{
  sent: boolean;
  simulated?: boolean;
  error?: string;
}> {
  const apiUrl = process.env.WHATSAPP_API_URL;
  const token = process.env.WHATSAPP_TOKEN;
  const ownerNumber = process.env.OWNER_WHATSAPP_NUMBER;

  const formattedText = [
    "🚀 *New Lead — Coxfuture Technology*",
    `• *Name:* ${payload.name}`,
    `• *Phone:* ${payload.phone}`,
    `• *Email:* ${payload.email}`,
    `• *Service:* ${payload.service}`,
    `• *Budget:* ${payload.budget}`,
    `• *Message:* ${payload.message}`,
  ].join("\n");

  if (!apiUrl || !token || !ownerNumber) {
    console.info(
      "[WhatsApp Alert Simulated] Configure WHATSAPP_API_URL, WHATSAPP_TOKEN, and OWNER_WHATSAPP_NUMBER in .env.local to enable live alerts."
    );
    return { sent: true, simulated: true };
  }

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: ownerNumber,
        type: "text",
        text: {
          preview_url: false,
          body: formattedText,
        },
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("[WhatsApp API Error]", res.status, errorText);
      return { sent: false, error: `WhatsApp API responded with ${res.status}` };
    }

    return { sent: true };
  } catch (error) {
    console.error("[WhatsApp API Exception]", error);
    return {
      sent: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<WhatsAppAlertPayload>;
    if (!body.name || !body.phone || !body.message) {
      return NextResponse.json(
        { error: "Missing required fields: name, phone, message" },
        { status: 400 }
      );
    }

    const result = await sendWhatsAppAlert({
      name: body.name,
      email: body.email || "Not provided",
      phone: body.phone,
      service: body.service || "General Inquiry",
      budget: body.budget || "Not specified",
      message: body.message,
    });

    if (!result.sent) {
      return NextResponse.json(
        { error: result.error || "Failed to send WhatsApp alert" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, simulated: Boolean(result.simulated) });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }
}
