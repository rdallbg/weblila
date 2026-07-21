import { Settings2, BarChart3, TrendingUp, DollarSign, Headphones, Users, type LucideIcon } from "lucide-react";
import type { SolutionKey } from "../types";

export const SOLUTIONS: { key: SolutionKey; Icon: LucideIcon }[] = [
  { key: "it",        Icon: Settings2  },
  { key: "marketing", Icon: BarChart3  },
  { key: "sales",     Icon: TrendingUp },
  { key: "finance",   Icon: DollarSign },
  { key: "cx",        Icon: Headphones },
  { key: "people",    Icon: Users      },
];

export const SOLUTION_METRICS: Record<SolutionKey, { value: string }[]> = {
  it:        [{ value: "73%" },  { value: "60%" },   { value: "8 hrs"  }],
  marketing: [{ value: "94%" },  { value: "3×"  },   { value: "12 hrs" }],
  sales:     [{ value: "27%" },  { value: "40%" },   { value: "2×"     }],
  finance:   [{ value: "85%" },  { value: "99.2%" }, { value: "4 days" }],
  cx:        [{ value: "52%" },  { value: "68%" },   { value: "3×"     }],
  people:    [{ value: "1 day" }, { value: "100%" }, { value: "20 hrs" }],
};
