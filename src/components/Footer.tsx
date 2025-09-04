'use client';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-gray-200 bg-white/70">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Contact</h4>
            <p className="mt-3 text-sm text-gray-600">📞 +212 715 931 703 (Morocco)</p>
            <p className="mt-1 text-sm text-gray-600">📞 +32 472 18 88 37 (Belgium)</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Web</h4>
            <a className="mt-3 block text-sm text-gray-600 hover:text-gray-900" href="https://www.testHive.online" target="_blank" rel="noreferrer">🌐 www.testHive.online</a>
            <a className="mt-1 block text-sm text-gray-600 hover:text-gray-900" href="https://www.linkedin.com/company/testhive-nador" target="_blank" rel="noreferrer">🔗 LinkedIn: testhive-nador</a>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Services</h4>
            <ul className="mt-3 space-y-1 text-sm text-gray-600">
              <li>Manual Testing</li>
              <li>Test Automation</li>
              <li>QA Strategy & Consulting</li>
              <li>Custom Software QA</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <p className="mt-3 text-sm text-gray-600">© {new Date().getFullYear()} TestHive. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}