export type NavItem = {
  href: string;
  label: string;
  badge?: "soon";
  children?: NavItem[];
};

export const NAV: NavItem[] = [
  {
    href: "/criteria",
    label: "Criteria",
    children: [
      { href: "/criteria", label: "Overview" },
      { href: "/criteria/trust-services", label: "Trust Services (2027)" },
      { href: "/criteria/description", label: "Description Criteria" },
      {
        href: "/criteria/changes",
        label: "Changes from 2017",
        children: [
          { href: "/criteria/changes/trust-services", label: "TSC vs 2017" },
          { href: "/criteria/changes/description", label: "DC vs 2017" },
        ],
      },
    ],
  },
  {
    href: "/lab",
    label: "Lab example",
    children: [
      { href: "/", label: "Overview" },
      { href: "/controls", label: "Controls" },
      {
        href: "/frameworks",
        label: "Frameworks",
        children: [
          { href: "/frameworks/security", label: "Security (2027 CC)" },
          { href: "/frameworks/availability", label: "Availability", badge: "soon" },
          {
            href: "/frameworks/confidentiality",
            label: "Confidentiality",
            badge: "soon",
          },
          { href: "/frameworks/aiuc-1", label: "AIUC-1", badge: "soon" },
        ],
      },
      { href: "/policies", label: "Policies" },
      { href: "/evidence", label: "Evidence" },
      { href: "/agent", label: "Agent activity" },
      { href: "/integrations", label: "Integrations" },
    ],
  },
  {
    href: "/report",
    label: "Mock report",
    children: [
      { href: "/report/cover", label: "Cover" },
      { href: "/report/section-1", label: "Section 1 — Opinion" },
      { href: "/report/section-2", label: "Section 2 — Assertion" },
      { href: "/report/section-3", label: "Section 3 — Description" },
      {
        href: "/report/section-4",
        label: "Section 4 — Tests",
        children: [
          { href: "/report/section-4/CC1", label: "CC1 Control environment" },
          { href: "/report/section-4/CC2", label: "CC2 Information & communication" },
          { href: "/report/section-4/CC3", label: "CC3 Risk assessment" },
          { href: "/report/section-4/CC4", label: "CC4 Monitoring" },
          { href: "/report/section-4/CC5", label: "CC5 Asset protection" },
          { href: "/report/section-4/CC6", label: "CC6 System operations" },
          { href: "/report/section-4/CC7", label: "CC7 Change management" },
          { href: "/report/section-4/CC8", label: "CC8 Vendor management" },
        ],
      },
      { href: "/report/section-5", label: "Section 5 — Other" },
    ],
  },
];
