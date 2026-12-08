import Head from "next/head";
import Link from "next/link";

export default function SMSConsent() {
  return (
    <>
      <Head>
        <title>SMS Consent Form | Flo Electric LLC</title>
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

        <h1>Flo Electric LLC</h1>
        <h2>Internal SMS Notification Authorization Form</h2>

        <p>
          This form authorizes Flo Electric LLC to send
          automated internal business notifications to
          consenting business personnel.
        </p>

        <h3>Purpose of Messages</h3>

        <ul>
          <li>New website inquiry notifications</li>
          <li>Electrical service request alerts</li>
          <li>Internal business notifications</li>
        </ul>

        <h3>SMS Consent</h3>

        <p>
          By voluntarily signing this form, I authorize
          Flo Electric LLC to send automated SMS
          notifications to the mobile number provided below.
          No marketing messages will be sent under this
          authorization.
        </p>

        <p>
          Message frequency varies. Message and data rates
          may apply. Reply STOP to cancel or HELP for
          assistance. Consent is voluntary and is not
          a condition of employment or purchase.
        </p>

        <p>
          Mobile carriers are not liable for delayed
          or undelivered messages.
        </p>

        <p>
          Full Name: __________________________________
        </p>

        <p>
          Mobile Number: ______________________________
        </p>

        <p>
          Position: ____________________________________
        </p>

        <p>
          [ ] I voluntarily agree to receive internal SMS
          notifications from Flo Electric LLC.
        </p>

        <p>
          Signature: __________________________________
        </p>

        <p>
          Date: _______________________________________
        </p>

        <h3>Privacy and Support</h3>

        <p>
          SMS opt-in information is not sold or shared
          with third parties for marketing purposes.
        </p>

        <p>
          Contact: floelectric941@gmail.com
        </p>

        <p>
          <Link href="/privacy-policy">Privacy Policy</Link>
          {" | "}
          <Link href="/terms">Terms & Conditions</Link>
        </p>

        <button
          onClick={() => window.print()}
          style={{
            padding: "12px 24px",
            backgroundColor: "#111827",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Print Authorization Form
        </button>
      </main>
    </>
  );
}
