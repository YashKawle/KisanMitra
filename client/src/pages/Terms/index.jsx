import { Link } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';

const TermsPage = () => {
  return (
    <div className="page-shell">
      <main className="section">
        <div className="container terms-page">
          <SectionHeading
            eyebrow="Terms & Services"
            title="Platform terms for KisanMitra users"
            description="Please read these terms carefully before using the KisanMitra platform. By accessing our services, you agree to be bound by these terms."
          />

          <div className="terms-card">
            <h3>1. General Terms</h3>
            <p>
              KisanMitra is a digital marketplace connecting farmers, traders, millers, and equipment service providers.
              The platform facilitates discovery and communication between parties but does not directly participate in
              any financial transactions between users unless explicitly stated.
            </p>
          </div>

          <div className="terms-card">
            <h3>2. User Accounts & Registration</h3>
            <p>
              Users must register with accurate personal and business information. Each user is responsible for
              maintaining the confidentiality of their account credentials. Users must select the appropriate role
              (Farmer, Trader, Miller) during registration, which determines the features and dashboards available to them.
            </p>
          </div>

          <div className="terms-card">
            <h3>3. Marketplace Listings</h3>
            <p>
              Farmers can list paddy, grains, and other agricultural produce with truthful descriptions, quantities, and pricing.
              Traders and millers may browse and express interest in listings. All listing content must comply with applicable
              laws and must not contain misleading information. KisanMitra reserves the right to remove listings that violate
              these terms.
            </p>
          </div>

          <div className="terms-card">
            <h3>4. Equipment Rentals</h3>
            <p>
              Equipment owners listing machinery (tractors, harvesters, pumps, etc.) on the rental section must provide
              accurate specifications, availability, and pricing. Renters agree to use the equipment responsibly and
              return it in the agreed condition. KisanMitra is not liable for any damages or disputes arising from
              equipment rental agreements between users.
            </p>
          </div>

          <div className="terms-card">
            <h3>5. User Conduct</h3>
            <p>
              Users agree to communicate respectfully and professionally. Any form of harassment, fraudulent activity,
              or misuse of the platform is strictly prohibited. Users must not attempt to manipulate listings, pricing,
              or other platform features in bad faith.
            </p>
          </div>

          <div className="terms-card">
            <h3>6. Transactions & Payments</h3>
            <p>
              KisanMitra currently facilitates direct communication between buyers and sellers. All financial transactions
              are conducted directly between the involved parties. The platform does not charge commissions on trades,
              though this policy may change with prior notice to users.
            </p>
          </div>

          <div className="terms-card">
            <h3>7. Limitation of Liability</h3>
            <p>
              KisanMitra provides the platform as-is and makes no warranties regarding the accuracy, completeness, or
              reliability of any listings or user-generated content. The platform shall not be held liable for any
              direct or indirect damages arising from the use of the service or transactions between users.
            </p>
          </div>

          <div className="terms-card">
            <h3>8. Modifications to Terms</h3>
            <p>
              KisanMitra reserves the right to update or modify these terms at any time. Users will be notified of
              significant changes via email or platform notifications. Continued use of the platform after changes
              constitutes acceptance of the updated terms.
            </p>
          </div>

          <div className="terms-card">
            <h3>9. Contact</h3>
            <p>
              For any questions regarding these terms, please contact us at <strong>support@kisanmitra.com</strong> or
              visit our <Link to="/contact">Contact page</Link>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsPage;

