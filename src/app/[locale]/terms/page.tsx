import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.terms" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;

  const sectionStyle: React.CSSProperties = { marginBottom: "2rem" };
  const h2Style: React.CSSProperties = { fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text)" };
  const pStyle: React.CSSProperties = { color: "var(--muted)", lineHeight: 1.8, marginBottom: "0.75rem" };
  const liStyle: React.CSSProperties = { color: "var(--muted)", lineHeight: 1.8, marginBottom: "0.25rem" };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, marginBottom: "0.5rem" }}>
        Terms of Service
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
        Last updated: March 28, 2026
      </p>

      <section style={sectionStyle}>
        <h2 style={h2Style}>1. Acceptance of Terms</h2>
        <p style={pStyle}>
          By accessing and using FinCalcHub (fincalchub.com), you accept and agree to be bound by these Terms
          of Service. If you do not agree, please do not use our services.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>2. Description of Service</h2>
        <p style={pStyle}>
          FinCalcHub provides free financial calculator tools including an economic indicators dashboard,
          dividend stock tracker, currency exchange calculator, and compound interest calculator. All tools
          are provided for informational and educational purposes only.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>3. Financial Disclaimer</h2>
        <p style={pStyle}>
          <strong>Important:</strong> The information and calculations provided by FinCalcHub are for
          informational and educational purposes only. They do not constitute financial, investment, legal,
          or tax advice. Past performance is not indicative of future results.
        </p>
        <p style={pStyle}>
          Always consult with a qualified financial advisor before making investment decisions. We make no
          representations regarding the accuracy, completeness, or timeliness of financial data provided.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>4. Use of Service</h2>
        <p style={pStyle}>You agree to use FinCalcHub only for lawful purposes and in compliance with these terms. You agree not to:</p>
        <ul style={{ paddingLeft: "1.5rem", marginBottom: "0.75rem" }}>
          <li style={liStyle}>Use the service in any way that violates applicable laws or regulations</li>
          <li style={liStyle}>Attempt to gain unauthorized access to any part of the service</li>
          <li style={liStyle}>Use automated tools to scrape, crawl, or harvest data from our site at scale</li>
          <li style={liStyle}>Transmit any malicious code or interfere with the service</li>
          <li style={liStyle}>Reproduce or redistribute our content without permission</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>5. Intellectual Property</h2>
        <p style={pStyle}>
          The FinCalcHub name, logo, website design, and content are owned by FinCalcHub and protected by
          intellectual property laws. You may not use our trademarks or copyrighted materials without
          prior written consent.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>6. Third-Party Data</h2>
        <p style={pStyle}>
          Our service relies on third-party data providers including the Federal Reserve (FRED API), Yahoo Finance,
          and ExchangeRate-API. We do not guarantee the accuracy, completeness, or timeliness of data obtained
          from these sources. Use of this data is at your own risk.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>7. Advertising</h2>
        <p style={pStyle}>
          FinCalcHub displays advertisements provided by Google AdSense. These ads are served by Google and
          subject to Google&apos;s advertising policies. We are not responsible for the content of third-party
          advertisements.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>8. Limitation of Liability</h2>
        <p style={pStyle}>
          To the maximum extent permitted by applicable law, FinCalcHub shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, including but not limited to loss of profits,
          data, or other intangible losses, resulting from your use of the service.
        </p>
        <p style={pStyle}>
          The service is provided &quot;as is&quot; without warranties of any kind, express or implied.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>9. Privacy</h2>
        <p style={pStyle}>
          Your use of FinCalcHub is subject to our{" "}
          <a href="/en/privacy-policy" style={{ color: "var(--accent)" }}>Privacy Policy</a>, which is
          incorporated into these Terms by reference.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>10. Changes to Terms</h2>
        <p style={pStyle}>
          We reserve the right to modify these Terms at any time. Changes will be effective immediately upon
          posting. Continued use of the service after changes constitutes acceptance of the new terms.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>11. Governing Law</h2>
        <p style={pStyle}>
          These Terms shall be governed by and construed in accordance with applicable law. Any disputes
          shall be resolved through binding arbitration or in courts of competent jurisdiction.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>12. Contact</h2>
        <p style={pStyle}>
          Questions about these Terms? Contact us at:{" "}
          <a href="mailto:support@fincalchub.com" style={{ color: "var(--accent)" }}>
            support@fincalchub.com
          </a>
        </p>
      </section>
    </div>
  );
}
