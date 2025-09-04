'use client';
import Image from 'next/image';

export default function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-6xl px-6 py-16">
      <h2 className="text-2xl font-bold tracking-tight">Services</h2>
      <p className="mt-2 max-w-2xl text-gray-600">Choose the engagement that fits your release cadence and risk profile.</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <ServiceCard
          title="Manual Testing"
          img="/services/manual.jpg"
          desc="Exploratory, regression, and functional validation to catch issues early and often."
          features={["Exploratory sessions","Regression packs","Test case design & execution (Jira/Xray, TestRail)"]}
        />
        <ServiceCard
          title="Test Automation"
          img="/services/automation.jpg"
          desc="E2E automation in under 90 days with Cypress, Playwright, or Selenium. CI dashboards included."
          features={["Framework setup & locator strategy","Reusable page objects","CI pipelines & flaky-test control"]}
        />
        <ServiceCard
          title="QA Strategy & Consulting"
          img="/services/strategy.jpg"
          desc="Risk-based plans, measurable KPIs, and process improvement to ship predictably."
          features={["Risk mapping & coverage matrices","Quality gates & DoD","Coaching, audits, tooling recommendations"]}
        />
        <ServiceCard
          title="Custom Software QA"
          img="/services/custom.jpg"
          desc="Tailored QA programs aligned to your domain, roadmap, and SLAs."
          features={["Domain-specific scenarios & UAT","API/Performance/Accessibility testing","Dedicated team & on-call options"]}
        />
      </div>

      <p className="mt-8 text-sm text-gray-600">Place images in <code>/public/services/</code> (manual.jpg, automation.jpg, strategy.jpg, custom.jpg).</p>
    </section>
  );
}

type CardProps = { title: string; desc: string; img: string; features: string[] };
function ServiceCard({ title, desc, img, features }: CardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      <div className="relative h-56 w-full">
        <Image src={img} alt={title} fill className="object-cover" sizes="(min-width: 1024px) 600px, 100vw" />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-xl bg-white/90 px-3 py-1 text-xs font-medium text-gray-800 shadow">{title}</span>
      </div>
      <div className="p-6">
        <p className="text-sm text-gray-600">{desc}</p>
        <ul className="mt-4 space-y-2 text-sm text-gray-700">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-blue-500 to-violet-500 text-white">•</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-3">
          <a href="#pricing" className="rounded-2xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90">See pricing</a>
          <a href="#contact" className="text-sm font-semibold text-gray-700 hover:text-gray-900">Get a quote →</a>
        </div>
      </div>
    </div>
  );
}