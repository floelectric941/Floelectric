import Head from "next/head";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Flo Electric LLC</title>
        <meta name="description" content="Flo Electric LLC Privacy Policy" />
      </Head>

      <main style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "60px 24px",
        lineHeight: "1.8",
        backgroundColor: "#ffffff",
        color: "#222222",
        minHeight: "100vh"
      }}>
        <Link href="/">← Back to Home</Link>

        <h1>Privacy Policy</h1>
        <p>Flo Electric LLC</p>

        <h2>Information We Collect</h2>
        <p>
          We may collect your name, phone number, email address,
          service address, and project details when you contact
          us or submit a service request through our website.
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          We use your information to respond to inquiries,
          prepare estimates, schedule electrical services,
          communicate regarding projects, and manage business
          operations.
        </p>

        <h2>SMS Notifications and Privacy</h2>
        <p>
          Flo Electric LLC uses automated SMS notifications
          to notify authorized business personnel of incoming
          service requests. Customers are not enrolled in
          SMS messaging by submitting a website inquiry.
        </p>

        <p>
          We do not sell or share your SMS opt-in data or
          personal information with third parties for
          marketing purposes.
        </p>

        <p>
          SMS consent and opt-in information will not be
          shared with third parties or affiliates for their
          own marketing or promotional purposes.
        </p>

        <h2>Information Sharing</h2>
        <p>
          Information may be processed by service providers
          necessary to operate our website, communications,
          and business services, or disclosed when required
          by law.
        </p>

        <h2>Data Security</h2>
        <p>
          We take reasonable measures to protect personal
          information from unauthorized access, disclosure,
          or misuse.
        </p>

        <h2>Contact Us</h2>
        <p>
          For privacy-related questions or requests concerning
          your personal information, please contact:
        </p>

        <p>
          Flo Electric LLC<br />
          Bradenton, Florida<br />
          <a href="mailto:floelectric941@gmail.com">
            floelectric941@gmail.com
          </a>
        </p>

        <p>
          <Link href="/">Return to Flo Electric LLC</Link>
        </p>
      </main>
    </>
  );
}
