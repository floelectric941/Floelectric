import Head from "next/head";
import Link from "next/link";

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Flo Electric LLC</title>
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

        <h1>Terms & Conditions</h1>
        <p>Flo Electric LLC</p>

        <h2>Website Use</h2>
        <p>
          This website provides information about electrical
          services offered by Flo Electric LLC. Submitting
          a service request does not create a binding
          service agreement or guarantee availability.
        </p>

        <h2>Estimates and Services</h2>
        <p>
          All electrical services are subject to an agreed
          scope of work, pricing, scheduling, and applicable
          service agreements.
        </p>

        <h2>SMS Terms and Conditions</h2>
        <p>
          Flo Electric LLC uses automated SMS messaging
          for internal business notifications, including
          alerts regarding new website service requests.
        </p>

        <p>
          Messages are sent only to authorized business
          personnel who have provided explicit consent.
          Customers are not subscribed to SMS messages
          by submitting a website form.
        </p>

        <p>
          Message frequency varies depending on incoming
          service requests. Message and data rates may apply.
        </p>

        <p>
          Recipients may reply STOP to opt out of future
          messages or reply HELP for assistance.
        </p>

        <p>
          Mobile carriers are not liable for delayed
          or undelivered messages.
        </p>

        <h2>Privacy Policy</h2>
        <p>
          Please review our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>
          {" "}for information about how we handle
          personal information.
        </p>

        <h2>Contact Information</h2>
        <p>
          Flo Electric LLC<br />
          Bradenton, Florida<br />
          <a href="mailto:floelectric941@gmail.com">
            floelectric941@gmail.com
          </a>
        </p>

        <Link href="/">Return to Home</Link>
      </main>
    </>
  );
}
