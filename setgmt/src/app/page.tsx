import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Home</h1>
      <p>
        <Link href="/setgmt/welcome">Go to /setgmt/welcome</Link>
      </p>
    </main>
  );
}
