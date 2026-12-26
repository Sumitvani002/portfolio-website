import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="wrap py-28">
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">Page not found</h1>
        <p className="mt-4 text-lg text-soft">This address does not match any page on the site.</p>
        <Link href="/" className="btn btn-main mt-8">Go to the homepage</Link>
      </main>
    </>
  );
}
