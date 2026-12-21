import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
        404
      </p>
      <h1 className="mt-3 font-editorial text-4xl font-medium text-[#17120E] sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 text-base text-[#4A423A]">
        The requested route does not exist on this site.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
        >
          Return home
        </Link>
        <Link
          href="/services/"
          className="rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-6 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17]"
        >
          View services
        </Link>
      </div>
    </div>
  );
}
