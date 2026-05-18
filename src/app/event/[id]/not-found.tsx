import Link from "next/link";

export default function EventNotFound() {
  return (
    <div className="gradient-bg page-center">
      <div className="glass-card mx-auto max-w-md px-12 py-14 text-center">
        <div className="mb-5 text-6xl">🔍</div>
        <h1 className="mb-3 font-[family-name:var(--font-playfair)] text-3xl font-bold text-gray-900">
          Event not found
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-gray-500">
          This event doesn&apos;t exist or may have been removed.
        </p>
        <Link
          href="/"
          className="inline-block rounded-xl bg-indigo-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-600 hover:shadow-indigo-300"
        >
          Create an Event
        </Link>
      </div>
    </div>
  );
}
