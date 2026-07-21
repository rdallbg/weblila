import { useState, useCallback } from "react";
import type { Page } from "../../types";

export function useNavigation(initial: Page = "home") {
  const [page, setPage] = useState<Page>(initial);

  const navigate = useCallback((target: Page) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return { page, navigate };
}
