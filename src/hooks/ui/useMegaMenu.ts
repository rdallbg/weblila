import { useState, useCallback } from "react";

export function useMegaMenu() {
  const [open, setOpen] = useState<string | null>(null);

  const openMenu = useCallback((key: string) => setOpen(key), []);
  const closeMenu = useCallback(() => setOpen(null), []);
  const isOpen = useCallback((key: string) => open === key, [open]);

  return { open, openMenu, closeMenu, isOpen };
}
