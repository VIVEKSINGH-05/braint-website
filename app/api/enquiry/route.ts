type Enquiry = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  product?: string;
  message?: string;
  website?: string;
};

export async function POST(req: Request) {
  const d: Enquiry = await req.json();
  if (d.website) return Response.json({ ok: true }); // spam trap
  if (!d.name || !d.email || !d.message)
    return Response.json({ error: "Missing fields" }, { status: 400 });

  const text = `Name: ${d.name}\nCompany: ${d.company || "-"}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nMachine: ${d.product || "-"}\n\n${d.message}`;
  console.log("NEW ENQUIRY\n" + text); // also visible in Vercel > Logs

  if (process.env.RESEND_API_KEY && process.env.MAIL_TO) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || "onboarding@resend.dev",
        to: [process.env.MAIL_TO],
        reply_to: d.email,
        subject: `New enquiry from ${d.name}`,
        text,
      }),
    });
    if (!r.ok) return Response.json({ error: "Mail failed" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
