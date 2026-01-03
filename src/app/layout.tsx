import { EntitlementsProvider } from "../lib/entitlements";

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  padding: 12,
  borderBottom: "1px solid #ddd",
  fontFamily: "system-ui",
};

const linkStyle: React.CSSProperties = {
  color: "inherit",
  textDecoration: "none",
  padding: "6px 10px",
  border: "1px solid #ddd",
  borderRadius: 8,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <script src="/flags-sdk.js" />
        <EntitlementsProvider>
          <nav style={navStyle}>
            <a href="/" style={linkStyle}>Home</a>
            <a href="/link-xss" style={linkStyle}>1) href XSS</a>
            <a href="/html-xss" style={linkStyle}>2) innerHTML XSS</a>
            <a href="/leak" style={linkStyle}>3) Import graph</a>
            <a href="/labs/react2shell/" style={linkStyle}>4) React2Shell demo</a>
          </nav>

          <div style={{ padding: 24 }}>{children}</div>
        </EntitlementsProvider>
      </body>
    </html>
  );
}
