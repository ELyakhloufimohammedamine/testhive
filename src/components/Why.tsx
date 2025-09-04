'use client';

export default function Why() {
  return (
    <section id="why" className="mx-auto w-full max-w-6xl px-6 py-16">
      <h2 className="text-2xl font-bold tracking-tight">Why Choose TestHive</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <WhyCard title="Fast setup" desc="Automation strategy in under 90 days so you see ROI quickly." />
        <WhyCard title="Proven automation" desc="Battle-tested frameworks and patterns that scale with your apps." />
        <WhyCard title="Transparent reporting" desc="Clear metrics, dashboards, and frequent communication." />
        <WhyCard title="Global delivery" desc="Based in Morocco, serving clients worldwide with agility." />
      </div>
    </section>
  );
}

function WhyCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="h-full rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}
