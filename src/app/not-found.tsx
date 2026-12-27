import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl text-forest">Page not found</h1>
      <p className="mt-4 text-muted">
        That page is not on the Sonoma Lawn Games site. Head back to the
        homepage or request a weekend date.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-forest px-5 py-3 text-sm font-semibold text-linen"
      >
        Back home
      </Link>
    </main>
  );
}
