import { ProfileLink } from "../../components/ProfileLink";

export default function LeakPage() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 24, lineHeight: 1.5 }}>
      <h2>3) Import graph leakage</h2>
      <p>
        A client component imports <code>src/config.ts</code>. That file also
        references a server-only secret. This is how secrets land in bundles.
      </p>

      <ProfileLink id="123" />

      <hr />
      <p>
        Check the inspector tools and search for "S3cr3t"
      </p>
    </main>
  );
}
