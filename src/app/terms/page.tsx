import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={headerStyle}>
        <h1 style={titleStyle}>Terms & Conditions</h1>
        <p style={subtitleStyle}>Last Updated: May 28, 2026</p>
      </div>

      <div style={contentStyle}>
        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>1. Agreement to Terms</h2>
          <p style={paragraphStyle}>
            By downloading, installing, or using <strong>Folder Preview</strong> (the &quot;Software&quot;), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, do not install or use the Software.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>2. License Grant</h2>
          <p style={paragraphStyle}>
            We grant you a personal, non-exclusive, non-transferable, revocable license to install and run the Software on Apple-branded macOS devices that you own or control, solely for personal or professional use, in accordance with these Terms and Apple App Store Product Usage Rules.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>3. Use Restrictions</h2>
          <p style={paragraphStyle}>
            You agree that you will not, and will not permit any third party to:
          </p>
          <ul style={listStyle}>
            <li style={listItemStyle}>Reverse engineer, decompile, or disassemble the Software, except to the extent permitted by applicable law.</li>
            <li style={listItemStyle}>Modify, adapt, or create derivative works based on the Software.</li>
            <li style={listItemStyle}>Rent, lease, lend, sell, redistribute, or sublicense the Software.</li>
            <li style={listItemStyle}>Use the Software for any unlawful purpose or in violation of macOS security settings.</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>4. Intellectual Property</h2>
          <p style={paragraphStyle}>
            All intellectual property rights in the Software, including copyright, trademarks, design, code, graphics, and documentation, are owned by us. No rights are transferred to you other than the limited user license granted in Section 2.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>5. Disclaimer of Warranties</h2>
          <p style={paragraphStyle}>
            <strong>The Software is provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; without warranties of any kind.</strong> To the maximum extent permitted by applicable law, we disclaim all warranties, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Software will meet your requirements or run completely error-free.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>6. Limitation of Liability</h2>
          <p style={paragraphStyle}>
            To the maximum extent permitted by applicable law, in no event shall the developer of Folder Preview be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenues, data, or files, incurred by you or any third party, whether in an action in contract or tort, arising from your access to, or use of, the Software.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>7. Governing Law</h2>
          <p style={paragraphStyle}>
            These Terms and Conditions shall be governed by and construed in accordance with the laws of the jurisdiction in which the developer operates, without regard to its conflict of law principles.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>8. Contact Us</h2>
          <p style={paragraphStyle}>
            If you have any questions or concerns about these Terms, please contact us at: <a href="mailto:yashchaniyara123@gmail.com" style={linkStyle}>yashchaniyara123@gmail.com</a>.
          </p>
        </section>
      </div>

      <div style={footerStyle}>
        <Link href="/" style={backLinkStyle}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}

// Styling Objects
const containerStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '800px',
  margin: '0 auto',
  padding: '60px 24px 100px 24px',
};

const headerStyle: React.CSSProperties = {
  textAlign: 'left',
  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  paddingBottom: '32px',
  marginBottom: '48px',
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
  fontWeight: 800,
  color: '#ffffff',
  marginBottom: '12px',
  fontFamily: 'var(--font-display)',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  color: 'var(--fg-dim)',
};

const contentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
};

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#ffffff',
  fontFamily: 'var(--font-display)',
};

const paragraphStyle: React.CSSProperties = {
  fontSize: '1.05rem',
  lineHeight: 1.6,
  color: 'var(--fg-muted)',
};

const listStyle: React.CSSProperties = {
  paddingLeft: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const listItemStyle: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: 1.5,
  color: 'var(--fg-muted)',
};

const linkStyle: React.CSSProperties = {
  color: 'var(--accent-blue)',
  textDecoration: 'underline',
};

const footerStyle: React.CSSProperties = {
  marginTop: '64px',
  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
  paddingTop: '32px',
};

const backLinkStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: 600,
  color: 'var(--accent-blue)',
  display: 'inline-flex',
  alignItems: 'center',
};
