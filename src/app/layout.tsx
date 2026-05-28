import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Folder Preview — Premium Folder Quick Look for macOS",
  description: "Preview any folder in Finder instantly with a single keystroke. View as list or icons, see sizes, path bar, hidden files, and deep folder structures natively in Quick Look.",
  keywords: ["macOS", "Quick Look", "Finder", "Folder Preview", "Utility", "productivity", "developer tools"],
  openGraph: {
    title: "Folder Preview — Premium Folder Quick Look for macOS",
    description: "Preview any folder in Finder instantly with a single keystroke.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Main Content */}
        <main style={mainStyle}>
          {children}
        </main>
      </body>
    </html>
  );
}

// Styling Constants (Inline CSS for styling layouts cleanly alongside globals.css)
const mainStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
};
