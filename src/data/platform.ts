import { Cpu, Layers, Network, Database, Shield, Globe } from "lucide-react";

export const PLATFORM_FEATURES = [
  { key: "ai_engine",  Icon: Cpu      },
  { key: "builder",    Icon: Layers   },
  { key: "triggers",   Icon: Network  },
  { key: "datastore",  Icon: Database },
  { key: "governance", Icon: Shield   },
  { key: "infra",      Icon: Globe    },
] as const;

export const INTEGRATION_NAMES = [
  "Salesforce", "HubSpot", "Slack", "Jira", "GitHub",
  "AWS", "Snowflake", "Airtable", "Zendesk", "Workday",
];
