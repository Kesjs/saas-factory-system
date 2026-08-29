import type { ReactNode } from "react";

export function ErrorState({ title = "Something went wrong", description, action }: { title?: string; description?: string; action?: ReactNode }) {
  return <section role="alert"><h2>{title}</h2>{description ? <p>{description}</p> : null}{action}</section>;
}
