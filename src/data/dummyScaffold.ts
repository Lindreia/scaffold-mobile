export interface Scaffold {
  id: string;
  site: string;
  status: string;
  date: string;
  description: string;
}

export const dummyScaffolds: Scaffold[] = [
  {
    id: "SCF-001",
    site: "Wellington CBD",
    status: "Installed",
    date: "2026-05-20",
    description: "Main building façade scaffold for painting.",
  },
  {
    id: "SCF-002",
    site: "Hamilton East",
    status: "Pending Inspection",
    date: "2026-05-22",
    description: "Temporary access scaffold for roof repairs.",
  },
  {
    id: "SCF-003",
    site: "Auckland Central",
    status: "Dismantled",
    date: "2026-05-18",
    description: "Completed project, scaffold removed.",
  },
];
