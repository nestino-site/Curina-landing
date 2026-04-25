import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24 text-center">
      <h1 className="font-display text-3xl text-anthracite">Page not found</h1>
      <p className="mt-4 font-sans text-stone text-sm">
        <Link href="/" className="underline underline-offset-4">
          Go home
        </Link>
      </p>
    </div>
  );
}
