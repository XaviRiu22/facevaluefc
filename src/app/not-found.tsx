import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="wrap page-pad">
      <h1>Page not found</h1>
      <p>That club or page is not in the verified FaceValueFC dataset.</p>
      <p>
        <Link href="/clubs">Clubs & stadiums</Link>
      </p>
    </main>
  );
}
