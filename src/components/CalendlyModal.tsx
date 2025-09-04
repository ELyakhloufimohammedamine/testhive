'use client';

type ModalProps = { open: boolean; onClose: () => void; url: string };
export default function CalendlyModal({ open, onClose, url }: ModalProps) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h3 className="text-sm font-semibold text-gray-900">Book a call</h3>
          <button onClick={onClose} className="rounded-full p-2 text-gray-500 hover:bg-gray-100">✕</button>
        </div>
        <div className="h-[70vh] w-full">
          <iframe title="Calendly" src={url} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
