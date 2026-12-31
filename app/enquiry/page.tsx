import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us | Send an Inquiry",
  description:
    "Tell BRAINT Packaging Solutions about your packaging requirement and our team will help you find the right solution.",
  alternates: { canonical: "/enquiry" },
};

function Mark({ icon }: { icon: string }) {
  return (
    <span className="enquiry-mark" aria-hidden="true">
      <img src={`/svg/${icon}.svg`} alt="" />
    </span>
  );
}

export default function Enquiry() {
  return (
    <>
      <section className="enquiry-page">
        <div className="enquiry-hero">
          <div className="enquiry-hero-copy">
            <div className="enquiry-eyebrow">
              <span /> CONTACT US
            </div>
            <h1>
              Let’s <strong>Connect</strong>
            </h1>
            <p>
              Have a packaging requirement or a specific query?
              <br className="hidden sm:block" /> Our team is here to help you
              with the right solution.
            </p>
          </div>
          <div
            className="enquiry-hero-image"
            role="img"
            aria-label="BRAINT Packaging Solutions facility"
          />
        </div>

        <div className="enquiry-main">
          <aside className="contact-card">
            <div className="contact-block contact-people">
              <Mark icon="contact" />
              <div className="contact-content">
                <h2>Get in Touch</h2>
                <div className="contact-person">
                  <Mark icon="about" />
                  <p>
                    <b>Gaurang Zode</b>
                    <a href="tel:+919687289938">+91 96872 89938</a>
                  </p>
                </div>
                <div className="contact-person">
                  <Mark icon="about" />
                  <p>
                    <b>Premsagar Kashyap</b>
                    <a href="tel:+919511992242">+91 95119 92242</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="contact-block contact-address">
              <Mark icon="factory" />
              <div className="contact-content">
                <h3>Our Address</h3>
                <p>
                  Shed No. C/96, Radhe Krishna Gold Commercial &amp; Industrial
                  Estate, Nr. Mahavir Circle, Kathwada, Ahmedabad-382430
                </p>
              </div>
            </div>
            <a
              className="map-card"
              href="https://maps.google.com/?q=Radhe+Krishna+Gold+Commercial+Industrial+Estate+Kathwada+Ahmedabad"
              target="_blank"
              rel="noreferrer"
            >
              <span className="map-pin">
                <img src="/svg/factory.svg" alt="" />
              </span>
              <span className="map-label">
                <b>BRAINT</b>
                <small>Packaging Solutions</small>
              </span>
              <span className="map-button">
                📍 View on Google Maps <b>↗</b>
              </span>
            </a>
          </aside>

          <section className="form-card">
            <div className="form-heading">
              <span />
              <div>
                <h2>Send Us an Inquiry</h2>
                <p>
                  Tell us about your requirement and our team will get back to
                  you shortly.
                </p>
              </div>
            </div>
            <EnquiryForm />
          </section>
        </div>

        <div className="enquiry-benefits">
          <Benefit icon="gear" title="Expert Guidance">
            Get the right packaging
            <br />
            solution for your needs
          </Benefit>
          <Benefit icon="industries" title="Application Support">
            Assistance from selection
            <br />
            to implementation
          </Benefit>
          <Benefit icon="support" title="Quick Response">
            Our team gets back to you
            <br />
            at the earliest
          </Benefit>
          <Benefit icon="clients" title="Long-Term Partnership">
            Reliable support and service
            <br />
            even after installation
          </Benefit>
        </div>
      </section>
    </>
  );
}

function Benefit({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="benefit">
      <span aria-hidden="true">
        <img src={`/svg/${icon}.svg`} alt="" />
      </span>
      <p>
        <b>{title}</b>
        <small>{children}</small>
      </p>
    </div>
  );
}
