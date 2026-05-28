import Link from "next/link";

export default function Home() {
  return (
    <div style={containerStyle}>
      <section style={heroSectionStyle}>
        {/* Simple Title */}
        <h1 style={titleStyle}>Folder Preview</h1>
        
        {/* Simple Subtitle */}
        <p style={subtitleStyle}>
          Instantly peek inside directories on macOS. Select any folder in Finder, press <kbd style={kbdStyle}>Spacebar</kbd> or <kbd style={kbdStyle}>⌘ + Y</kbd>, and view its contents, sizes, and structure without opening a single window.
        </p>

        {/* Clean, Simple Call to Action */}
        <div style={ctaGroupStyle}>
          <a 
            href="https://apps.apple.com/app/folder-preview/id1234567890" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={primaryButtonStyle}
          >
            Download on the App Store
          </a>
        </div>
      </section>

      {/* Centered Minimalist Footer */}
      <footer style={minimalFooterStyle}>
        <Link href="/privacy" style={minimalFooterLinkStyle}>
          Privacy Policy
        </Link>
        <span style={minimalFooterDividerStyle}>&bull;</span>
        <Link href="/terms" style={minimalFooterLinkStyle}>
          Terms & Conditions
        </Link>
        <span style={minimalFooterDividerStyle}>&bull;</span>
        <Link href="/contact" style={minimalFooterLinkStyle}>
          Contact Us
        </Link>
      </footer>
    </div>
  );
}

// Minimalist Styling Objects
const containerStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "640px",
  margin: "0 auto",
  padding: "0 24px",
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
};

const heroSectionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  padding: "80px 0 40px 0",
  flex: 1,
  justifyContent: "center",
};

const titleStyle: React.CSSProperties = {
  fontSize: "clamp(2.5rem, 8vw, 3.5rem)",
  fontWeight: 800,
  color: "#ffffff",
  marginBottom: "16px",
  fontFamily: "var(--font-display)",
  letterSpacing: "-0.03em",
};

const subtitleStyle: React.CSSProperties = {
  fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
  color: "var(--fg-muted)",
  lineHeight: 1.6,
  marginBottom: "36px",
  fontWeight: 400,
};

const kbdStyle: React.CSSProperties = {
  background: "hsla(217, 30%, 15%, 0.8)",
  border: "1px solid hsla(217, 30%, 30%, 0.6)",
  borderRadius: "6px",
  padding: "2px 6px",
  fontSize: "0.9em",
  fontWeight: 600,
  color: "#ffffff",
  fontFamily: "var(--font-sans)",
};

const ctaGroupStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
};

const primaryButtonStyle: React.CSSProperties = {
  padding: "14px 32px",
  borderRadius: "999px",
  fontSize: "0.95rem",
  fontWeight: 700,
  background: "linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-purple) 100%)",
  color: "#ffffff",
  boxShadow: "0 8px 30px rgba(59, 130, 246, 0.3)",
  display: "inline-flex",
  alignItems: "center",
  textDecoration: "none",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const minimalFooterStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "12px",
  padding: "40px 0",
  width: "100%",
  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
};

const minimalFooterLinkStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  color: "var(--fg-dim)",
  fontWeight: 500,
  textDecoration: "none",
  transition: "color 0.2s ease",
};

const minimalFooterDividerStyle: React.CSSProperties = {
  color: "rgba(255, 255, 255, 0.15)",
  fontSize: "0.85rem",
};
