import type { NavWithMenu, Page } from "../types";

export const NAV_WITH_MENU: NavWithMenu[] = ["Platform", "Solutions", "Company"];

export const NAV_PAGE_MAP: Record<NavWithMenu, Page> = {
  Platform:  "platform",
  Solutions: "solutions",
  Company:   "company",
};
