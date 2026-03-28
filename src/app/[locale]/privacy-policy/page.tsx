import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.privacy" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;

  const sectionStyle: React.CSSProperties = { marginBottom: "2rem" };
  const h2Style: React.CSSProperties = { fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text)" };
  const h3Style: React.CSSProperties = { fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--text)" };
  const pStyle: React.CSSProperties = { color: "var(--muted)", lineHeight: 1.8, marginBottom: "0.75rem" };
  const liStyle: React.CSSProperties = { color: "var(--muted)", lineHeight: 1.8, marginBottom: "0.25rem" };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, marginBottom: "0.5rem" }}>
        Privacy Policy
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
        Last updated: March 28, 2026
      </p>

      <section style={sectionStyle}>
        <h2 style={h2Style}>1. Introduction</h2>
        <p style={pStyle}>
          FinCalcHub (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy.
          This Privacy Policy explains how we collect, use, disclose, and safeguard your information
          when you visit our website at fincalchub.com.
        </p>
        <p style={pStyle}>
          Contact: <a href="mailto:support@fincalchub.com" style={{ color: "var(--accent)" }}>support@fincalchub.com</a>
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>2. Information We Collect</h2>
        <p style={pStyle}>We collect the following types of information:</p>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}><strong>Usage Data:</strong> Pages visited, time spent, browser type, IP address, and referral URLs via Google Analytics.</li>
          <li style={liStyle}><strong>Contact Information:</strong> Name, email address, and message content when you use our contact form.</li>
          <li style={liStyle}><strong>Cookies:</strong> Essential cookies for site functionality and advertising cookies from Google AdSense.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>3. Cookies</h2>
        <h3 style={h3Style}>3.1 Essential Cookies</h3>
        <p style={pStyle}>Required for the site to function. Cannot be disabled.</p>
        <h3 style={h3Style}>3.2 Analytics Cookies</h3>
        <p style={pStyle}>Used to understand how visitors interact with our site (Google Analytics).</p>
        <h3 style={h3Style}>3.3 Advertising Cookies (Google AdSense)</h3>
        <p style={pStyle}>
          We use Google AdSense to display advertisements. Google may use cookies to show personalized ads
          based on your interests. You can opt out of personalized advertising at{" "}
          <a href="https://www.google.com/settings/ads" style={{ color: "var(--accent)" }} target="_blank" rel="noopener noreferrer">
            google.com/settings/ads
          </a>.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>4. How We Use Your Information</h2>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}>To provide and improve our financial calculator tools</li>
          <li style={liStyle}>To respond to contact form submissions</li>
          <li style={liStyle}>To display relevant advertisements via Google AdSense</li>
          <li style={liStyle}>To analyze site usage and improve user experience</li>
          <li style={liStyle}>To comply with legal obligations</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>5. GDPR — EU/EEA Rights</h2>
        <p style={pStyle}>
          If you are located in the European Union or European Economic Area, you have the following rights
          under the General Data Protection Regulation (GDPR):
        </p>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}><strong>Right of Access:</strong> Request a copy of your personal data.</li>
          <li style={liStyle}><strong>Right to Rectification:</strong> Request correction of inaccurate data.</li>
          <li style={liStyle}><strong>Right to Erasure:</strong> Request deletion of your personal data.</li>
          <li style={liStyle}><strong>Right to Restrict Processing:</strong> Request we limit how we use your data.</li>
          <li style={liStyle}><strong>Right to Data Portability:</strong> Receive your data in a structured format.</li>
          <li style={liStyle}><strong>Right to Object:</strong> Object to our processing of your data.</li>
        </ul>
        <p style={pStyle}>
          <strong>Legal Basis for Processing:</strong> Legitimate interests (site analytics), consent (advertising cookies),
          and contract performance (contact form responses).
        </p>
        <p style={pStyle}>
          <strong>Retention Period:</strong> Contact form data is retained for up to 12 months. Analytics data is
          retained according to Google Analytics default settings (26 months).
        </p>
        <p style={pStyle}>
          To exercise your rights, contact us at{" "}
          <a href="mailto:support@fincalchub.com" style={{ color: "var(--accent)" }}>support@fincalchub.com</a>.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>6. CCPA — California Consumer Rights</h2>
        <p style={pStyle}>
          If you are a California resident, you have the following rights under the California Consumer
          Privacy Act (CCPA):
        </p>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}><strong>Right to Know:</strong> Request information about the personal data we collect, use, disclose, and sell.</li>
          <li style={liStyle}><strong>Right to Delete:</strong> Request deletion of your personal data.</li>
          <li style={liStyle}><strong>Right to Opt-Out:</strong> Opt out of the sale of your personal data. We do not sell personal data.</li>
          <li style={liStyle}><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights.</li>
        </ul>
        <p style={pStyle}>
          To exercise your California rights, contact:{" "}
          <a href="mailto:support@fincalchub.com" style={{ color: "var(--accent)" }}>support@fincalchub.com</a>
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>7. Third-Party Services</h2>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}><strong>Google AdSense:</strong> Advertising network. See <a href="https://policies.google.com/privacy" style={{ color: "var(--accent)" }} target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
          <li style={liStyle}><strong>Google Analytics:</strong> Site analytics. Data is anonymized.</li>
          <li style={liStyle}><strong>Formspree:</strong> Contact form processing. See <a href="https://formspree.io/legal/privacy-policy" style={{ color: "var(--accent)" }} target="_blank" rel="noopener noreferrer">Formspree Privacy Policy</a>.</li>
          <li style={liStyle}><strong>FRED API:</strong> Economic data from the Federal Reserve Bank of St. Louis.</li>
          <li style={liStyle}><strong>Yahoo Finance:</strong> Stock and dividend data.</li>
          <li style={liStyle}><strong>ExchangeRate-API:</strong> Currency exchange rate data.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>8. Data Security</h2>
        <p style={pStyle}>
          We implement appropriate technical and organizational security measures to protect your information.
          Our site uses HTTPS encryption. However, no method of transmission over the Internet is 100% secure.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>9. Children&apos;s Privacy</h2>
        <p style={pStyle}>
          Our services are not directed to children under 13. We do not knowingly collect personal information
          from children under 13.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>10. Changes to This Policy</h2>
        <p style={pStyle}>
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting
          the new policy on this page with an updated &quot;Last updated&quot; date.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>11. Contact</h2>
        <p style={pStyle}>
          For privacy-related questions or to exercise your rights, contact us at:{" "}
          <a href="mailto:support@fincalchub.com" style={{ color: "var(--accent)" }}>
            support@fincalchub.com
          </a>
        </p>
      </section>
    </div>
  );
}
