import Link from "next/link";

export function MobileCtaBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 gap-3 border-t border-line bg-cream/94 p-3 backdrop-blur-xl md:hidden">
      <Link href="/order" className="rounded-full bg-primary px-4 py-3 text-center text-sm font-extrabold text-white">
        Order Food
      </Link>
      <Link href="/launch-your-brand" className="rounded-full border-2 border-primary bg-white px-4 py-3 text-center text-sm font-extrabold text-primary">
        Start a Brand
      </Link>
    </div>
  );
}
