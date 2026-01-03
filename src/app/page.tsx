export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui", lineHeight: 1.5 }}>
      <h1>React Security Lab</h1>
      <p>Four bug classes, one app.</p>

      <ul>
        <li><a href="/link-xss">1) XSS via javascript: URI in href</a></li>
        <li><a href="/html-xss">2) XSS via dangerouslySetInnerHTML</a></li>
        <li><a href="/leak">3) Import graph leakage</a></li>
        <li><a href="/labs/react2shell/">4) React2Shell demo</a></li>
      </ul>
    </main>
  );
}
