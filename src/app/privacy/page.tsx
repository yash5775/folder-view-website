import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={headerStyle}>
        <h1 style={titleStyle}>Privacy Policy</h1>
        <p style={subtitleStyle}>Last Updated: May 28, 2026</p>
      </div>

      <div style={contentStyle}>
        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>1. Introduction</h2>
          <p style={paragraphStyle}>
            Welcome to <strong>Folder Preview</strong>. We are committed to protecting your privacy. This Privacy Policy explains our practices regarding information collected from users of our macOS application and Quick Look Finder Extension (collectively, the &quot;Service&quot;).
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>2. Zero Data Collection & Offline-First</h2>
          <p style={paragraphStyle}>
            <strong>Folder Preview operates 100% locally and offline.</strong> We believe that your file structure and metadata are your own private business.
          </p>
          <ul style={listStyle}>
            <li style={listItemStyle}><strong>No Server Communication:</strong> The application does not communicate with any external servers, APIs, or cloud services.</li>
            <li style={listItemStyle}><strong>No Analytics:</strong> We do not include any tracking software, telemetry libraries, or third-party analytics SDKs.</li>
            <li style={listItemStyle}><strong>No Personal Information:</strong> We do not collect, store, transmit, or share your names, email addresses, usage profiles, or system identifiers.</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>3. File & Directory Access</h2>
          <p style={paragraphStyle}>
            Folder Preview integrates with Finder via the standard macOS Quick Look Extension API.
          </p>
          <ul style={listStyle}>
            <li style={listItemStyle}><strong>User-Triggered Execution:</strong> The extension is only activated when you select a folder and explicitly press the <kbd style={kbdStyle}>Spacebar</kbd> or <kbd style={kbdStyle}>⌘ + Y</kbd>.</li>
            <li style={listItemStyle}><strong>Local Metadata Analysis:</strong> The extension reads the directory contents (filenames, sizes, hidden status) to build the preview. This information is processed in memory on your Mac and is immediately discarded when the Quick Look window is closed. It is never written to disk or sent over a network.</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>4. macOS App Sandboxing</h2>
          <p style={paragraphStyle}>
            Folder Preview is built with strict compliance to Apple&apos;s sandboxing security rules. It operates under standard user permissions and only reads folder structures that you grant access to within Finder. It has no network entitlements.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>5. Changes to This Privacy Policy</h2>
          <p style={paragraphStyle}>
            We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>6. Contact Us</h2>
          <p style={paragraphStyle}>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at: <a href="mailto:yashchaniyara123@gmail.com" style={linkStyle}>yashchaniyara123@gmail.com</a>.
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

const kbdStyle: React.CSSProperties = {
  background: 'hsla(217, 30%, 15%, 0.8)',
  border: '1px solid hsla(217, 30%, 30%, 0.6)',
  borderRadius: '6px',
  padding: '2px 8px',
  fontSize: '0.9em',
  fontWeight: 600,
  color: '#ffffff',
  fontFamily: 'var(--font-sans)',
  margin: '0 2px',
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
