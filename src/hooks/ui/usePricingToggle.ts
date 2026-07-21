import { useState, useCallback } from "react";
import type { BillingCycle } from "../../types";

export function usePricingToggle(initial: BillingCycle = "monthly") {
  const [billing, setBilling] = useState<BillingCycle>(initial);

  const toggle = useCallback(() => {
    setBilling((prev) => (prev === "monthly" ? "annual" : "monthly"));
  }, []);

  const set = useCallback((cycle: BillingCycle) => setBilling(cycle), []);

  return { billing, toggle, set, isAnnual: billing === "annual" };
}
