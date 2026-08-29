"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Tabs — brique mécanique fixe (aria/clavier via Radix).
 * L'indicateur actif est animé avec un layoutId framer-motion : seule
 * "signature" visuelle, discrète, pas un effet générique shadcn brut.
 *
 * Utilisable non-contrôlé (defaultValue) ou contrôlé (value + onValueChange)
 * — le state interne sert seulement à savoir quel trigger est actif pour
 * positionner l'indicateur.
 */
const ActiveValueContext = React.createContext<{ active?: string; groupId: string }>({
  groupId: "tabs",
});

type TabsProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>;

export function Tabs({ defaultValue, value, onValueChange, children, ...props }: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(value ?? defaultValue);
  const groupId = React.useId();

  const handleChange = (v: string) => {
    setInternalValue(v);
    onValueChange?.(v);
  };

  React.useEffect(() => {
    if (value !== undefined) setInternalValue(value);
  }, [value]);

  return (
    <TabsPrimitive.Root defaultValue={defaultValue} value={value} onValueChange={handleChange} {...props}>
      <ActiveValueContext.Provider value={{ active: internalValue, groupId }}>
        {children}
      </ActiveValueContext.Provider>
    </TabsPrimitive.Root>
  );
}

export function TabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn("inline-flex items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1", className)}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  children,
  value,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) {
  const { active, groupId } = React.useContext(ActiveValueContext);
  const isActive = active === value;

  return (
    <TabsPrimitive.Trigger
      value={value}
      className={cn(
        "relative rounded-md px-3 py-1.5 text-sm font-medium outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
        isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]",
        className
      )}
      {...props}
    >
      {isActive && (
        <motion.span
          layoutId={`${groupId}-indicator`}
          className="absolute inset-0 -z-10 rounded-md bg-[var(--bg-surface)] shadow-sm"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
        />
      )}
      <span className="relative">{children}</span>
    </TabsPrimitive.Trigger>
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
        className
      )}
      {...props}
    />
  );
}
