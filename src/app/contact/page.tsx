"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// 📝 STEP 1: Replace this placeholder ID with your actual Tally Form ID
// Your Tally embed URL looks like: https://tally.so/embed/w4d123...
// You just need to paste the "w4d123" part below!
const TALLY_FORM_ID = "68MjZe"; // A premium default contact form ID for immediate preview

export default function ContactPage() {
  const [tallyFormId, setTallyFormId] = useState(TALLY_FORM_ID);

  useEffect(() => {
    // Load Tally embed script for dynamic resizing and messaging
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);

    // Watch for Tally script events to make sure iframe resizes smoothly
    const handleTallyLoad = () => {
      // @ts-ignore
      if (typeof Tally !== "undefined") {
        // @ts-ignore
        Tally.loadEmbeds();
      }
    };
    script.addEventListener("load", handleTallyLoad);

    return () => {
      script.removeEventListener("load", handleTallyLoad);
      // Clean up script on unmount if it exists in body
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div style={containerStyle} className="animate-fade-in">
      <style>{`
        .interactive-card {
          transition: border-color 0.3s ease, background-color 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .interactive-card:hover {
          border-color: var(--card-border-hover) !important;
          background-color: hsla(222, 40%, 10%, 0.8) !important;
          transform: translateY(-2px);
        }
        .tally-iframe-container {
          position: relative;
          width: 100%;
          min-height: 520px;
          border-radius: 8px;
          overflow: hidden;
          background: transparent;
        }
      `}</style>

      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Get in Touch</h1>
        <p style={subtitleStyle}>Have questions, suggestions, or feedback about Folder Preview? We&apos;d love to hear from you.</p>
      </div>

      {/* Main split-screen layout */}
      <div style={splitLayoutStyle}>
        
        {/* Tally Form Card (Left column) */}
        <div style={formCardStyle}>
          <h2 style={sectionTitleStyle}>Send a Message</h2>
          <p style={sectionDescStyle}>Fill out the form below, and we will get back to you as soon as possible.</p>

          <div className="tally-iframe-container">
            <iframe
              data-tally-src={`https://tally.so/embed/${tallyFormId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
              loading="lazy"
              width="100%"
              height="520"
              style={{ border: "none", background: "transparent" }}
              title="Contact Us"
            />
          </div>
        </div>

        {/* Sidebar contact options (Right column) */}
        <div style={sidebarStyle}>
          <h2 style={sectionTitleStyle}>Direct Contact Info</h2>
          <p style={sectionDescStyle}>Prefer other channels? Reach out to us directly or view our repositories.</p>

          <div style={cardGridStyle}>
            {/* Email Card */}
            <a href="mailto:yashchaniyara123@gmail.com" style={sidebarCardStyle} className="interactive-card">
              <div style={cardHeaderStyle}>
                <div style={{ ...iconBgStyle, color: "var(--accent-blue)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                </div>
                <div style={cardMetaStyle}>
                  <h3 style={cardTitleStyle}>Email Support</h3>
                  <p style={cardLinkTextStyle}>yashchaniyara123@gmail.com</p>
                </div>
              </div>
              <p style={cardBodyStyle}>Send us an email directly. We typically reply within 24 hours.</p>
            </a>

            {/* GitHub Card */}
            <a href="https://github.com/yash5775/folder-view-website" target="_blank" rel="noopener noreferrer" style={sidebarCardStyle} className="interactive-card">
              <div style={cardHeaderStyle}>
                <div style={{ ...iconBgStyle, color: "var(--accent-purple)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                  </svg>
                </div>
                <div style={cardMetaStyle}>
                  <h3 style={cardTitleStyle}>GitHub Repo</h3>
                  <p style={cardLinkTextStyle}>yash5775 / folder-view-website</p>
                </div>
              </div>
              <p style={cardBodyStyle}>Explore the source code, open issues, or submit pull requests directly.</p>
            </a>

            {/* Quick Tips Box */}
            <div style={tipsCardStyle}>
              <h4 style={tipsTitleStyle}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
                  <path d="M9 18h6"></path>
                  <path d="M10 22h4"></path>
                </svg>
                Looking for App Store?
              </h4>
              <p style={tipsBodyStyle}>
                If you are looking to download the latest builds of Folder Preview, check out the download link on the homepage.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Back button Footer */}
      <div style={footerStyle}>
        <Link href="/" style={backLinkStyle}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}

// Styling Objects (Matches Privacy & Home structures seamlessly)
const containerStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "1000px",
  margin: "0 auto",
  padding: "60px 24px 100px 24px",
};

const headerStyle: React.CSSProperties = {
  textAlign: "left",
  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  paddingBottom: "32px",
  marginBottom: "48px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
  fontWeight: 800,
  color: "#ffffff",
  marginBottom: "12px",
  fontFamily: "var(--font-display)",
};

const subtitleStyle: React.CSSProperties = {
  fontSize: "1.05rem",
  color: "var(--fg-dim)",
  maxWidth: "700px",
  lineHeight: 1.5,
};

const splitLayoutStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "40px",
  alignItems: "stretch",
};

const formCardStyle: React.CSSProperties = {
  flex: "1 1 500px",
  background: "var(--card-bg)",
  border: "1px solid var(--card-border)",
  borderRadius: "16px",
  padding: "36px",
  display: "flex",
  flexDirection: "column",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  position: "relative",
  overflow: "hidden",
};

const sidebarStyle: React.CSSProperties = {
  flex: "1 1 360px",
  display: "flex",
  flexDirection: "column",
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 700,
  color: "#ffffff",
  marginBottom: "8px",
  fontFamily: "var(--font-display)",
};

const sectionDescStyle: React.CSSProperties = {
  fontSize: "0.95rem",
  color: "var(--fg-muted)",
  marginBottom: "28px",
  lineHeight: 1.5,
};

const cardGridStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const sidebarCardStyle: React.CSSProperties = {
  background: "rgba(13, 20, 38, 0.4)",
  border: "1px solid var(--card-border)",
  borderRadius: "12px",
  padding: "20px",
  display: "block",
  textDecoration: "none",
  color: "inherit",
};

const cardHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "10px",
};

const iconBgStyle: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "8px",
  background: "rgba(255, 255, 255, 0.04)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const cardMetaStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 700,
  color: "#ffffff",
};

const cardLinkTextStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  color: "var(--fg-dim)",
};

const cardBodyStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "var(--fg-muted)",
  lineHeight: 1.4,
};

const tipsCardStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)",
  border: "1px solid rgba(99, 102, 241, 0.15)",
  borderRadius: "12px",
  padding: "20px",
};

const tipsTitleStyle: React.CSSProperties = {
  fontSize: "0.95rem",
  fontWeight: 700,
  color: "var(--accent-blue)",
  marginBottom: "8px",
  display: "flex",
  alignItems: "center",
};

const tipsBodyStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  color: "var(--fg-muted)",
  lineHeight: 1.4,
};

const footerStyle: React.CSSProperties = {
  marginTop: "64px",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  paddingTop: "32px",
};

const backLinkStyle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 600,
  color: "var(--accent-blue)",
  display: "inline-flex",
  alignItems: "center",
};
