import { siteConfig } from "./siteContent";

function createMailtoLink({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n"),
  );

  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}

export async function submitContactForm(payload) {
  if (siteConfig.contactApiUrl) {
    const response = await fetch(siteConfig.contactApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("The contact API request failed.");
    }

    return {
      mode: "api",
      message: "Your message has been sent successfully.",
    };
  }

  if (siteConfig.contactEmail) {
    window.location.href = createMailtoLink(payload);

    return {
      mode: "mailto",
      message: "Your email client has been opened with a pre-filled draft.",
    };
  }

  throw new Error("Add VITE_CONTACT_API_URL or VITE_CONTACT_EMAIL to enable contact submissions.");
}
