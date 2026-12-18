// The WaslMed mark: two rounded links that hook through each other to form a cross.
// "Wasl" means a link, and the record is what links a patient to each doctor.
export function Mark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="2.5" width="10" height="27" rx="5" stroke="currentColor" strokeWidth="2.6" />
      <path d="M11 11H7.5a5 5 0 0 0 0 10H11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21 11h3.5a5 5 0 0 1 0 10H21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = '', arabic = true }: { className?: string; arabic?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark size={26} className="text-[var(--wasl)]" />
      <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)]">waslmed</span>
      {arabic && <span lang="ar" className="font-arabic text-[15px] text-[var(--muted)] translate-y-[1px]">وصل</span>}
    </span>
  );
}
