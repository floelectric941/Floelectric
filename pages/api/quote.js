export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const { name, phone, email, service, message, website, _gotcha } =
  req.body || {};

  // Reject basic automated spam
 if (website || _gotcha) {
    return res.status(400).json({ error: "Invalid request" });
  }

  if (
    ![name, phone, email, message].every(
      (v) => typeof v === "string" && v.trim()
    ) ||
    name.length > 100 ||
    phone.length > 30 ||
    email.length > 254 ||
    message.length > 2000 ||
    (service && (typeof service !== "string" ||
      service.length > 100))
  ) {
    return res.status(400).json({
      error: "Invalid form details"
    });
  }

  // Send the existing email notification
  try {
    const emailResponse = await fetch(
      "https://formspree.io/f/mkgqvokb",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          message
        })
      }
    );

    if (!emailResponse.ok) {
      throw new Error("Email submission failed");
    }
  } catch {
    return res.status(502).json({
      error: "Unable to submit request"
    });
  }

  // Send the new SMS notification
  try {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;
    const to = process.env.TWILIO_TO_NUMBER;

    if (!sid || !token || !from || !to) {
      throw new Error("Missing Twilio configuration");
    }

    const text = [
      "NEW FLO ELECTRIC LEAD!",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service || "Not specified"}`,
      `Project: ${message.slice(0, 500)}`
    ].join("\n");

    const smsResponse = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization:
            "Basic " +
            Buffer.from(`${sid}:${token}`).toString("base64"),
          "Content-Type":
            "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          From: from,
          To: to,
          Body: text
        })
      }
    );

    if (!smsResponse.ok) {
      const smsError = await smsResponse.json();
console.error("Twilio SMS failed:", smsResponse.status, smsError.code);
    }
  } catch {
    console.error("SMS notification failed");
  }

  return res.status(200).json({
    success: true
  });
}
