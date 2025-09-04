'use client';

type CTAProps = { onBookClick?: () => void };
export default function CTA({ onBookClick }: CTAProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 via-blue-600 to-violet-600 p-10 text-white shadow-lg">
        <h3 className="text-2xl font-bold">Ready to ship with confidence? Let’s talk.</h3>
        <button onClick={onBookClick} className="mt-6 rounded-2xl bg-white/95 px-5 py-3 text-sm font-semibold text-gray-900 shadow hover:bg-white">Book Your Call</button>
      </div>
    </section>
  );
}