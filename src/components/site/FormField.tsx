import type { ReactNode } from "react";

export const inputCls = "w-full rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/15";

export function FormField({ label, id, error, children }: { label: string; id: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}
