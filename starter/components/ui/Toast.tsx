"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Toast — brique mécanique fixe (aria-live via Radix, auto-dismiss, swipe).
 * Usage : envelopper le layout avec <ToastProvider>, puis appeler useToast()
 * n'importe où pour déclencher un toast. Le style vient des tokens ;
 * ne pas coder de couleur en dur par variant en dehors des accents sémantiques.
 */
type ToastVariant = "default" | "success" | "error" | "warning";

type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
};

type ToastContextValue = {
  toast: (item: Omit<ToastItem, "id">) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

const VARIANT_ICON: Record<ToastVariant, React.ElementType> = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
};

const VARIANT_ACCENT: Record<ToastVariant, string> = {
  default: "text-[var(--info)]",
  success: "text-[var(--success)]",
  error: "text-[var(--danger)]",
  warning: "text-[var(--warning)]",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const toast = React.useCallback((item: Omit<ToastItem, "id">) => {
    const id = crypto.randomUUID();
    setItems((prev) => [...prev, { id, variant: "default", duration: 4000, ...item }]);
  }, []);

  const remove = (id: string) => setItems((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}

        <AnimatePresence initial={false}>
          {items.map((item) => {
            const Icon = VARIANT_ICON[item.variant ?? "default"];
            return (
              <ToastPrimitive.Root
                key={item.id}
                duration={item.duration}
                onOpenChange={(open) => !open && remove(item.id)}
                asChild
                forceMount
              >
                <motion.li
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={cn(
                    "flex items-start gap-3 rounded-lg border border-[var(--border-default)]",
                    "bg-[var(--bg-surface)] p-4 pr-8 shadow-md list-none"
                  )}
                >
                  <Icon className={cn("size-5 shrink-0 mt-0.5", VARIANT_ACCENT[item.variant ?? "default"])} />
                  <div className="flex flex-col gap-0.5">
                    <ToastPrimitive.Title className="text-sm font-medium text-[var(--text-primary)]">
                      {item.title}
                    </ToastPrimitive.Title>
                    {item.description && (
                      <ToastPrimitive.Description className="text-xs text-[var(--text-secondary)]">
                        {item.description}
                      </ToastPrimitive.Description>
                    )}
                  </div>
                  <ToastPrimitive.Close
                    className="absolute right-2 top-2 rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
                    aria-label="Fermer"
                  >
                    <X className="size-3.5" />
                  </ToastPrimitive.Close>
                </motion.li>
              </ToastPrimitive.Root>
            );
          })}
        </AnimatePresence>

        <ToastPrimitive.Viewport
          className={cn(
            "fixed bottom-0 right-0 z-[100] flex w-full max-w-sm list-none flex-col gap-2 p-4",
            "outline-none"
          )}
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/** Hook pour déclencher un toast : const { toast } = useToast(); toast({ title, variant }) */
export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast doit être utilisé à l'intérieur de <ToastProvider>.");
  return ctx;
}
