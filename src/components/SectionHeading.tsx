import type { ReactNode } from 'react';
export default function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <header className="section-heading"><p className="section-index eyebrow"><span className="text-primary">§ {number}</span><span>{label}</span></p><h2 className="section-title">{title}</h2><div className="section-action">{children}</div></header>;
}
