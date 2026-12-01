import { prisma } from "../../../../prisma/lib/prisma";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please submit valid form data." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "Please submit valid form data." }, { status: 400 });
  }

  const { name, email, subject, message } = payload;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return Response.json(
      { error: "Please provide your name, email, topic, and message." },
      { status: 400 },
    );
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();

  if (
    !cleanName ||
    cleanName.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
    cleanEmail.length > 254 ||
    !cleanSubject ||
    cleanSubject.length > 120 ||
    !cleanMessage ||
    cleanMessage.length > 5000
  ) {
    return Response.json(
      { error: "Please check your details and keep your message under 5,000 characters." },
      { status: 400 },
    );
  }

  try {
    await prisma.form.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
      },
    });

    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact form submission.", error);
    return Response.json(
      { error: "Your message could not be sent right now. Please try again." },
      { status: 500 },
    );
  }
}
