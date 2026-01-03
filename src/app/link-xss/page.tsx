export default function LinkXssPage({
  searchParams
}: {
  searchParams: { to?: string };
}) {
  const to = searchParams.to ?? "https://example.com";

  return (
    <main style={{ fontFamily: "system-ui", padding: 24, lineHeight: 1.5 }}>
      <h2>1) XSS via javascript: URI in href</h2>
      <p>
        React escapes HTML, but it does not “fix” dangerous URL schemes for you.
      </p>

      <p>
        Link target (untrusted): <code>{to}</code>
      </p>

      {/* Intentionally vulnerable */}
      <a href={to}>Click me</a>

      <hr />
      <p>Try:</p>
      <pre>/link-xss?to=javascript:alert(document.domain)</pre>
    </main>
  );
}
