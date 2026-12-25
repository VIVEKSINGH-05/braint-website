import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

const inquiryStyles = `
body:has(.enquiry-page) main{overflow:hidden}.enquiry-page{min-height:72vh;padding:0 0 34px;color:#0a2254;background:#fff}
 .enquiry-hero{position:relative;display:grid;grid-template-columns:36% 64%;height:clamp(280px,28.5vw,380px);overflow:hidden;border-radius:0;background:#f4f9ff}.enquiry-hero-copy{z-index:1;display:flex;flex-direction:column;justify-content:center;padding:24px 24px 24px max(4.5vw,38px)}.enquiry-eyebrow{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:800}.enquiry-eyebrow span,.form-heading>span{display:inline-block;width:27px;height:4px;border-radius:4px;background:#ff7800}.enquiry-hero h1{margin:2px 0 0;font-size:clamp(36px,3.2vw,50px);line-height:1.2;letter-spacing:-1.5px;font-weight:800}.enquiry-hero h1 strong{color:#f47700}.enquiry-hero-copy p{margin-top:4px;font-size:clamp(15px,1.1vw,17px);line-height:1.45}.enquiry-hero-image{min-width:0;margin-left:-38px;background:url('/coverImages/ModernBraintPackaging.png') center/cover no-repeat;border-left:3px solid white;border-radius:150px 0 0}
 .enquiry-main{position:relative;z-index:2;display:grid;grid-template-columns:minmax(270px,.72fr) minmax(0,1.5fr);gap:18px;max-width:1432px;margin:10px auto 20px;padding:0 24px}
.map-card{position:relative;display:block;height:90px;margin-top:10px;overflow:hidden;border-radius:10px;background:linear-gradient(135deg,#e9f0e8,#d7e7ed 45%,#edf1eb);color:#102454;text-decoration:none}.map-card:before{position:absolute;inset:0;content:'';opacity:.5;background:repeating-linear-gradient(135deg,transparent 0 17px,#fff 18px 23px,transparent 24px 42px)}.map-pin{position:absolute;top:19px;left:37%;z-index:1;color:#fb7800;font-size:38px}.map-label{position:absolute;top:17px;left:49%;z-index:1;display:flex;flex-direction:column;border-radius:7px;background:#fff;padding:6px 9px;font-size:14px;line-height:1.3}.map-label small{font-size:12px}.map-button{position:absolute;bottom:6px;left:7px;z-index:1;border-radius:6px;background:#fff;padding:4px 8px;font-size:14px;font-weight:700}
.form-card{padding:8px 22px 13px}.form-heading{display:flex;align-items:flex-start;gap:12px;margin-bottom:5px}.form-heading>span{margin-top:11px}.form-heading h2{margin:0;font-size:23px;line-height:1.45;font-weight:800}.form-heading p{margin:-1px 0 0;font-size:14px}.enquiry-form{display:grid;grid-template-columns:1fr 1fr;gap:7px 24px;font-size:13px;font-weight:700}.enquiry-form>label{min-width:0;display:block}.enquiry-form em{color:#e24c25;font-style:normal}.input-wrap{position:relative;display:flex;align-items:center;height:36px;margin-top:3px;overflow:hidden;border:1px solid #cdd7e3;border-radius:7px;background:#fff}.input-wrap i{width:34px;flex:0 0 34px;text-align:center;color:#102454;font-size:14px;font-style:normal}.input-wrap input,.input-wrap select,.input-wrap textarea{min-width:0;width:100%;height:100%;border:0;outline:none;background:transparent;color:#14264b;font:400 13px Sora,sans-serif}.input-wrap select{appearance:none}.input-wrap:has(select):after{position:absolute;right:12px;width:7px;height:7px;content:'';transform:translateY(-2px) rotate(45deg);border-right:1.5px solid #152953;border-bottom:1.5px solid #152953;pointer-events:none}.requirement-field{grid-column:1/-1}.textarea-wrap{height:72px;align-items:flex-start}.textarea-wrap i{padding-top:5px}.input-wrap textarea{padding:5px;resize:vertical}.form-actions{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:8px}.upload-control{position:relative;display:flex!important;align-items:center;gap:12px;min-height:44px;padding:3px 12px;border:1px solid #d0d9e4;border-radius:7px;background:#f8faff;cursor:pointer}.upload-control small{display:block;font-size:12px;font-weight:400}.upload-control input{position:absolute;inset:0;width:100%;opacity:0}.form-actions button{display:flex;align-items:center;justify-content:center;gap:20px;min-height:44px;border:0;border-radius:8px;background:linear-gradient(100deg,#ff7900,#ff6b00);color:white;font:700 15px Sora,sans-serif;cursor:pointer}.enquiry-success{grid-column:1/-1;padding:18px;border-radius:9px;background:#effaf2;color:#155c2e}.form-error{grid-column:1/-1;color:#b42318}
.enquiry-benefits{display:flex;flex-flow:row nowrap;align-items:center;justify-content:center;gap:14px;max-width:1385px;margin:auto;padding:16px 22px;border:1px solid #e4ebf4;border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(11,42,91,.07)}.benefit{display:flex;flex:1 1 0;min-width:0;align-items:center;justify-content:center;gap:13px;padding-right:14px;border-right:2px solid #f26b1d}.benefit:last-child{padding-right:0;border-right:0}.benefit>span img{width:34px;height:34px;flex:0 0 auto;filter:invert(48%) sepia(98%) saturate(2355%) hue-rotate(2deg) brightness(103%) contrast(105%)}.benefit p{margin:0;font-size:13px;line-height:1.4}.benefit b,.benefit small{display:block}.benefit b{font-size:14px}.benefit small{color:#35425e}
.enquiry-mark img{width:26px;height:26px;filter:invert(48%) sepia(98%) saturate(2355%) hue-rotate(2deg) brightness(103%) contrast(105%)}.map-pin img{width:38px;height:38px;filter:invert(48%) sepia(98%) saturate(2355%) hue-rotate(2deg) brightness(103%) contrast(105%)}.input-wrap i img{width:17px;height:17px;vertical-align:middle;filter:invert(48%) sepia(98%) saturate(2355%) hue-rotate(2deg) brightness(103%) contrast(105%)}.upload-control>span:first-child img{width:22px;height:22px;filter:invert(48%) sepia(98%) saturate(2355%) hue-rotate(2deg) brightness(103%) contrast(105%)}
@media(max-width:700px){.enquiry-page{padding:12px 14px 24px}.enquiry-hero{grid-template-columns:1fr;height:360px;min-height:360px}.enquiry-hero-copy{padding:22px 18px}.enquiry-hero-image{display:block;position:absolute;inset:0;z-index:0;margin:0;opacity:.38;border:0;border-radius:0}.enquiry-main{grid-template-columns:1fr}.contact-card{display:grid;grid-template-columns:1fr 1fr;gap:10px}.contact-people{grid-column:1/-1}.contact-address{margin:0;padding:0;border:0}.map-card{height:100%;min-height:90px;margin:0}.form-card{padding:13px}.enquiry-benefits{grid-template-columns:1fr 1fr;gap:15px 8px}.benefit{gap:8px}.benefit>span{font-size:27px}}@media(max-width:430px){.contact-card{grid-template-columns:1fr}.contact-people{grid-column:auto}.contact-address{padding-top:9px;border-top:1px solid #e5eaf1}.enquiry-form{grid-template-columns:1fr}.requirement-field,.form-actions{grid-column:1}.form-actions{grid-template-columns:1fr}}
.enquiry-page{background:#fff}.enquiry-hero{background:#f4f9ff}.contact-card,.form-card{background:#fff;border:1px solid #edf1f6;border-radius:15px;box-shadow:0 8px 24px rgba(11,42,91,.07)}.contact-card{display:flex;flex-direction:column;gap:12px;padding:18px;min-width:0}.contact-block{display:flex;align-items:flex-start;gap:14px}.contact-people{width:100%}.contact-content{min-width:0;flex:1}.contact-content h2{margin:1px 0 8px;padding:0 0 9px;border-bottom:1px solid #e5eaf1;font-size:18px;line-height:1.35;font-weight:800}.contact-person{display:flex;align-items:center;gap:12px;margin:9px 0 0}.contact-person .enquiry-mark{width:38px;height:38px;flex:0 0 38px}.contact-person p{margin:0;font-size:14px;line-height:1.45}.contact-person b,.contact-person a{display:block}.contact-person a{color:inherit;text-decoration:none}.contact-address{padding-top:12px;border-top:1px solid #e5eaf1}.contact-address h3{margin:0 0 4px;font-size:16px;font-weight:800}.contact-address p{margin:0;font-size:14px;line-height:1.5}.map-card{height:112px;margin-top:auto}.form-card{padding:14px 24px 18px}.form-heading{margin-bottom:10px}.enquiry-main{align-items:stretch}.enquiry-form{row-gap:10px}@media(max-width:700px){.enquiry-page{padding:12px 0 24px}.enquiry-hero{height:360px;min-height:360px;grid-template-columns:1fr}.enquiry-hero-copy{padding:22px 20px}.enquiry-hero-image{display:block;position:absolute;inset:0;z-index:0;margin:0;opacity:.38;border:0;border-radius:0}.enquiry-main{padding:0 14px}.contact-card{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:13px}.contact-people{grid-column:1/-1}.contact-address{margin:0;padding:12px 0 0;border-top:1px solid #e5eaf1}.map-card{height:90px;min-height:90px;margin:0}.form-card{padding:13px}}
`;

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
      <style>{inquiryStyles}</style>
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
