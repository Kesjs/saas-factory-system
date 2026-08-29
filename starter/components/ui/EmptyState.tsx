import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <section aria-label={title}><h2>{title}</h2>{description ? <p>{description}</p> : null}{action}</section>;
}
