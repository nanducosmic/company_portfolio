import Header from "../components/Header";
import Footer from "../components/Footer";
import Section from "../components/Section";
import Sidebar from "../components/Sidebar";
import "../styles/legal.css";

export default function Legal() {
  return (
    <>
      <Header />

      <div className="layout">
        <Sidebar />

        <main className="content">
          <h1 id="tos" className="page-title">Terms of Service</h1>
          <p className="effective-date">
            Effective Date: <strong>08-01-2025</strong>
          </p>

          <Section id="service" title=" Service Description">
            <p>
              We provide bulk email sending and email infrastructure support,
              including domain warm-up, monitoring, and delivery optimization.
              Our services are designed to improve email deliverability while
              complying with global anti-spam standards.
            </p>
          </Section>

          <Section id="usage" title=" Acceptable Use Policy">
            <p>
              Clients agree to use our bulk email services only for legal and
              legitimate purposes. The following are strictly prohibited:
            </p>
            <p>Sending spam, unsolicited, or deceptive emails</p>
            <p>Use of purchased, scraped, or unauthorized email lists</p>
            <p>Phishing, malware, fraud, or misleading content</p>
            <p>Violation of CAN-SPAM, GDPR, UAE regulations, or any applicable laws</p>
            <p>
              We reserve the right to suspend or terminate services if misuse is
              detected.
            </p>
          </Section>

          <Section id="domain" title=" Domain Reputation & Warm-Up">
            <p>New domains require a warm-up and reputation-building period</p>
            <p>Sending limits may apply during this period</p>
            <p>Limits are adjusted based on sending behavior and complaint rates</p>
            <p>Clients must follow recommended sending schedules</p>
            <p>Failure to comply may affect deliverability and extend the verification period.</p>
          </Section>

          <Section id="client" title=" Client Responsibilities">
            <p>Email content accuracy and legality</p>
            <p>Maintaining clean and permission-based email lists</p>
            <p>Including unsubscribe links where required</p>
            <p>Monitoring campaign performance</p>
          </Section>

          <Section id="availability" title=" Service Availability">
            <p>
              While we strive for high availability, we do not guarantee uninterrupted
              service due to maintenance, third-party providers, or external network issues.
            </p>
          </Section>

          <Section id="liability" title=" Suspension & Termination">
            <p>
              We may suspend or terminate services without notice if terms are violated,
              spam complaints exceed limits, or blacklist risks are identified. No refunds will be issued in cases of misuse.
            </p>
          </Section>

          <Section id="limitation" title=" Limitation of Liability">
            <p>
              Our liability is limited to the amount paid for the service. We are not
              responsible for delivery failures, blacklisting caused by misuse, or data loss from external factors.
            </p>
          </Section>

          <Section id="modifications" title=" Modifications">
            <p>
              We reserve the right to update these terms at any time. Continued use
              of the service indicates acceptance of the updated terms.
            </p>
          </Section>

          <hr className="divider" />

          <h1 id="privacy" className="page-title">Privacy Policy</h1>
          <p className="effective-date">
            Effective Date: <strong>08-01-2026</strong>
          </p>

          <Section id="data" title=" Information We Collect">
            <p>Company name and contact details</p>
            <p>Email sending data (volume, timing, bounce rates)</p>
            <p>Technical information for monitoring and optimization</p>
          </Section>

          <Section id="use" title=" Use of Information">
            <p>Provide and maintain services</p>
            <p>Monitor reputation and performance</p>
            <p>Improve deliverability and security</p>
            <p>Comply with legal obligations</p>
          </Section>

          <Section id="data-protection" title=" Data Protection">
            <p>We implement industry-standard security measures to protect client
            data from unauthorized access, misuse, or disclosure.</p>
          </Section>

          <Section id="third-party" title=" Third-Party Services">
            <p>We may use trusted third-party providers who are bound by confidentiality and data protection obligations.</p>
          </Section>

          <Section id="retention" title=" Data Retention">
            <p>Data is retained only as long as necessary for service delivery, compliance, or legal requirements.</p>
          </Section>

          <Section id="rights" title=" Client Rights">
            <p>Request access to their data</p>
            <p>Request correction or deletion where applicable</p>
            <p>Withdraw consent subject to service limitations</p>
          </Section>

          <Section id="cookies" title=" Cookies & Tracking">
            <p>Our website may use cookies for performance and analytics purposes. You may disable cookies in your browser settings.</p>
          </Section>

          <Section id="policy-updates" title=" Policy Updates">
            <p>We may update this Privacy Policy periodically. Changes will be posted on our website.</p>
          </Section>
        </main>
      </div>

      <Footer />
    </>
  );
}
