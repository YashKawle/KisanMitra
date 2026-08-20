import { Link } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';

const PrivacyPolicyPage = () => {
  return (
    <div className="page-shell">
      <main className="section">
        <div className="container privacy-page">
          <SectionHeading
            eyebrow="Privacy Policy"
            title="How KisanMitra handles your data"
            description="Your privacy is important to us. This policy outlines how we collect, use, and protect your personal information when you use the KisanMitra platform."
          />

          <div className="privacy-card">
            <h3>1. Information We Collect</h3>
            <p>
              When you register on KisanMitra, we collect personal information such as your name, email address,
              phone number, location, and role (Farmer, Trader, or Miller). We may also collect profile pictures
              and documents you choose to upload. When you create listings, we store details about your produce,
              equipment, pricing, and availability.
            </p>
          </div>

          <div className="privacy-card">
            <h3>2. How We Use Your Information</h3>
            <p>
              We use your information to:
            </p>
            <ul>
              <li>Create and manage your account and role-based dashboard</li>
              <li>Display your listings to other users on the marketplace</li>
              <li>Facilitate communication between buyers, sellers, and renters</li>
              <li>Improve platform features and user experience</li>
              <li>Send important service updates and policy changes</li>
            </ul>
          </div>

          <div className="privacy-card">
            <h3>3. Data Sharing</h3>
            <p>
              KisanMitra does not sell your personal data to third parties. Your contact information is shared with
              other users only when you choose to initiate a transaction or respond to a listing. We may share
              anonymized aggregate data for analytical and reporting purposes.
            </p>
          </div>

          <div className="privacy-card">
            <h3>4. Data Security</h3>
            <p>
              We implement industry-standard security measures to protect your data from unauthorized access,
              alteration, disclosure, or destruction. This includes encryption of sensitive data, secure server
              infrastructure, and regular security audits. However, no method of transmission over the internet
              is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          <div className="privacy-card">
            <h3>5. Cookies</h3>
            <p>
              KisanMitra uses cookies and similar tracking technologies to enhance your browsing experience,
              remember your preferences, and analyze platform usage. You can control cookie settings through
              your browser preferences. Disabling cookies may affect certain platform features.
            </p>
          </div>

          <div className="privacy-card">
            <h3>6. User Rights</h3>
            <p>
              You have the right to:
            </p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your account and associated data</li>
              <li>Withdraw consent for data processing at any time</li>
              <li>Export your data in a commonly used format</li>
            </ul>
          </div>

          <div className="privacy-card">
            <h3>7. Changes to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page, and
              we will notify users of material changes via email or platform notifications. We encourage you
              to review this policy periodically.
            </p>
          </div>

          <div className="privacy-card">
            <h3>8. Contact Us</h3>
            <p>
              If you have any questions, concerns, or requests regarding your privacy or this policy, please
              reach out to us at <strong>support@kisanmitra.com</strong> or visit our{' '}
              <Link to="/contact">Contact page</Link>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;

