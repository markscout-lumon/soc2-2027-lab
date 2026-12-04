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
      { href: "/criteria/security", label: "Security (CC)" },
      { href: "/criteria/availability", label: "Availability" },
      { href: "/criteria/confidentiality", label: "Confidentiality" },
      { href: "/criteria/processing-integrity", label: "Processing Integrity" },
      { href: "/criteria/privacy", label: "Privacy" },
      { href: "/criteria/changes", label: "Changes from 2017" },
    ],
  },
  {
    href: "/lab",
    label: "Lab example",
    children: [
      { href: "/", label: "Overview" },
      { href: "/controls", label: "Controls" },
      {
        href: "/testing",
        label: "Testing Criterion",
        children: [
          { href: "/testing", label: "Series index" },
          { href: "/testing/CC1", label: "CC1 Control environment" },
          { href: "/testing/CC2", label: "CC2 Information and communication" },
          { href: "/testing/CC3", label: "CC3 Risk assessment" },
          { href: "/testing/CC4", label: "CC4 Monitoring" },
          { href: "/testing/CC5", label: "CC5 Asset protection" },
          { href: "/testing/CC6", label: "CC6 System operations" },
          { href: "/testing/CC7", label: "CC7 Change management" },
          { href: "/testing/CC8", label: "CC8 Vendor management" },
        ],
      },
    ],
  },
  {
    href: "/report",
    label: "Mock report",
    children: [
      { href: "/report/cover", label: "Cover" },
      { href: "/report/section-1", label: "Section 1 Opinion" },
      { href: "/report/section-2", label: "Section 2 Assertion" },
      { href: "/report/section-3", label: "Section 3 Description" },
      {
        href: "/report/section-4",
        label: "Section 4 Tests",
        children: [
          { href: "/report/section-4/CC1", label: "CC1 Control environment" },
          { href: "/report/section-4/CC2", label: "CC2 Information and communication" },
          { href: "/report/section-4/CC3", label: "CC3 Risk assessment" },
          { href: "/report/section-4/CC4", label: "CC4 Monitoring" },
          { href: "/report/section-4/CC5", label: "CC5 Asset protection" },
          { href: "/report/section-4/CC6", label: "CC6 System operations" },
          { href: "/report/section-4/CC7", label: "CC7 Change management" },
          { href: "/report/section-4/CC8", label: "CC8 Vendor management" },
        ],
      },
      { href: "/report/section-5", label: "Section 5 Other" },
    ],
  },
];
