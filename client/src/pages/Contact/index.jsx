import SectionHeading from '../../components/SectionHeading';

const ContactPage = () => {
  return (
    <div className="page-shell">
      <main className="section" id='contact'>
        <div className="container contact-page">
          <SectionHeading eyebrow="Contact us" title="We are here to support your agri journey" description="Reach out for marketplace support, equipment rental queries, or general partnership conversations." />
          <div className="contact-card">
            <p><strong>Email:</strong> support@kisanmitra.com</p>
            <p><strong>Phone:</strong> +91 1800 123 456</p>
            <p><strong>Location:</strong> Gondia, Maharashtra</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
