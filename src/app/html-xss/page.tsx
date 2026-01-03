import { marked } from "marked";

export default function HtmlXssPage({
  searchParams
}: {
  searchParams: { md?: string };
}) {
  const md = searchParams.md ?? "Hello **world**";
  const html = marked.parse(md) as string;

  return (
    <main style={{ fontFamily: "system-ui", padding: 24, lineHeight: 1.5 }}>
      <h2>2) XSS via dangerouslySetInnerHTML</h2>
      <p>We render user-controlled markdown to HTML. Bad idea without sanitization.</p>

      <p>Input markdown:</p>
      <pre>{md}</pre>

      <p>Rendered HTML (vulnerable):</p>
      <div
        style={{ padding: 12, border: "1px solid #ccc" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <hr />
      <p>Try:</p>
      <pre>
/html-xss?md=%3Cimg%20src%3Dx%20onerror%3Dalert(document.domain)%3E
      </pre>
    </main>
  );
}
