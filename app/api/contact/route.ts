import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendWhatsAppAlert } from "@/app/api/whatsapp/route";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactFormSchema.safeParse(json);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message || "Invalid form data.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    let web3FormsResult: { sent: boolean; simulated?: boolean } = {
      sent: true,
      simulated: true,
    };

    if (accessKey) {
      const wfRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Inquiry from ${data.name} — ${data.service}`,
          from_name: "Coxfuture Technology Website",
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: data.service,
          budget: data.budget,
          message: data.message,
          autoresponse:
            "Thank you for contacting Coxfuture Technology! We have received your inquiry and our strategist will reach out within 2 business hours.",
        }),
      });

      if (!wfRes.ok) {
        const wfBody = await wfRes.text();
        console.error("[Web3Forms Error]", wfRes.status, wfBody);
        return NextResponse.json(
          { error: "Failed to submit inquiry via email provider." },
          { status: 502 }
        );
      }
      web3FormsResult = { sent: true, simulated: false };
    } else {
      console.info(
        "[Web3Forms Simulated] Set WEB3FORMS_ACCESS_KEY in .env.local to send live auto-replies."
      );
    }

    // Trigger instant WhatsApp alert to owner
    const whatsappResult = await sendWhatsAppAlert(data);

    return NextResponse.json({
      success: true,
      web3forms: web3FormsResult,
      whatsapp: whatsappResult,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 400 }
    );
  }
}
