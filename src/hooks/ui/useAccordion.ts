import { useState, useCallback } from "react";

export function useAccordion(defaultOpen: number | null = null) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  const toggle = useCallback((index: number) => {
    setOpen((prev) => (prev === index ? null : index));
  }, []);

  const isOpen = useCallback((index: number) => open === index, [open]);

  return { open, toggle, isOpen };
}
