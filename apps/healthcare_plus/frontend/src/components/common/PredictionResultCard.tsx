import type { ReactNode } from "react";

export function PredictionResultCard({ title, items }: { title: string; items: Array<{ label: string; value: ReactNode }> }) {
  return (
    <section className="panel result-card">
      <h3>{title}</h3>
      <dl className="result-list">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
