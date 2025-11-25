import { ModuleId } from "../types/session";

export type ModuleMetric = {
  label: string;
  value: string;
  trend?: string;
  trendDirection?: "up" | "down";
};

export type ModuleEntry = {
  id: string;
  title: string;
  subtitle: string;
  meta?: string;
  status?: string;
};

export type ModuleConfig = {
  moduleId: ModuleId;
  title: string;
  description: string;
  metrics: ModuleMetric[];
  sections: Array<{
    title: string;
    subtitle?: string;
    items: ModuleEntry[];
  }>;
  actions?: string[];
};

export const dashboardMetrics: ModuleMetric[] = [
  { label: "Active Jobs", value: "124", trend: "+12%", trendDirection: "up" },
  { label: "New Leads", value: "58", trend: "+8%", trendDirection: "up" },
  { label: "Installations this week", value: "19", trend: "+3%", trendDirection: "up" },
  { label: "Overdue tasks", value: "7", trend: "−2%", trendDirection: "down" },
];

export const pipelineHighlights: ModuleEntry[] = [
  {
    id: "lead-9241",
    title: "Solar Upgrade · Camberwell",
    subtitle: "Sales · Stage: Proposal sent",
    meta: "Last touch 2 hours ago",
    status: "High priority",
  },
  {
    id: "lead-9242",
    title: "8.6kW New Build · Geelong",
    subtitle: "On-Field · Requires roof photos",
    meta: "Due tomorrow",
    status: "Assign installer",
  },
  {
    id: "lead-9243",
    title: "Battery retrofit · Mornington",
    subtitle: "Operations · Waiting on approval",
    meta: "ETA Friday",
    status: "Review docs",
  },
];

export const actionCards: ModuleEntry[] = [
  {
    id: "action-1",
    title: "2 site visits pending scheduling",
    subtitle: "Camberwell • Templestowe",
    meta: "Assign roofers before 4 PM",
    status: "Due today",
  },
  {
    id: "action-2",
    title: "Payroll exports need review",
    subtitle: "Operations • Week 43",
    meta: "10 approvals pending",
    status: "Review",
  },
  {
    id: "action-3",
    title: "Rebate submissions awaiting docs",
    subtitle: "Project Management",
    meta: "3 households missing compliance",
    status: "Upload today",
  },
];

export const teamLoad = [
  {
    id: "team-1",
    title: "Sales Pods",
    subtitle: "12 / 15 deals active",
    meta: "72% utilization",
    status: "Healthy",
  },
  {
    id: "team-2",
    title: "On-field crews",
    subtitle: "9 crews dispatched",
    meta: "3 standby crews",
    status: "Monitor weather",
  },
  {
    id: "team-3",
    title: "Operations desk",
    subtitle: "48 open tasks",
    meta: "6 approvals due",
    status: "At capacity",
  },
];

const baseSections = (items: ModuleEntry[]): ModuleConfig["sections"] => [
  {
    title: "In progress",
    items: items.slice(0, Math.min(4, items.length)),
  },
];

export const moduleConfigs: Record<ModuleId, ModuleConfig> = {
  "leads-crm": {
    moduleId: "leads-crm",
    title: "Leads CRM",
    description: "Track high-converting residential leads and assign pods quickly.",
    metrics: [
      { label: "New this week", value: "32", trend: "+4%", trendDirection: "up" },
      { label: "Won rate", value: "48%", trend: "+2%", trendDirection: "up" },
    ],
    sections: [
      {
        title: "Pipeline focus",
        subtitle: "Top opportunities by score",
        items: [
          {
            id: "crm-1",
            title: "Batteries · Hawthorn",
            subtitle: "Score 92 · Needs finance doc",
            meta: "Owner: James · Updated 1h ago",
            status: "Send quote",
          },
          {
            id: "crm-2",
            title: "New build · Sunshine Coast",
            subtitle: "Score 88 · Waiting on usage bill",
            meta: "Owner: Priya · Updated 3h ago",
            status: "Request file",
          },
        ],
      },
    ],
    actions: ["Create lead", "Import spreadsheet"],
  },
  "site-visit": {
    moduleId: "site-visit",
    title: "Site Visits",
    description: "Manage in-home assessments with roof data and installer availability.",
    metrics: [
      { label: "Visits today", value: "11", trend: "+3", trendDirection: "up" },
      { label: "Ready for install", value: "6", trend: "+1", trendDirection: "up" },
    ],
    sections: [
      {
        title: "Scheduled visits",
        items: [
          {
            id: "sv-1",
            title: "King residence · Brighton",
            subtitle: "Roof pitch 18°, 3-phase",
            meta: "10:00 AM · Liam / Sophie",
            status: "Check weather",
          },
          {
            id: "sv-2",
            title: "Chaudhary · Pakenham",
            subtitle: "Tile roof, needs extra harness",
            meta: "1:30 PM · Field pod 3",
            status: "Confirm access",
          },
        ],
      },
    ],
    actions: ["Create visit", "Share checklist"],
  },
  "subcontractor-site-visit": {
    moduleId: "subcontractor-site-visit",
    title: "Retailer Site Visit",
    description: "View the visits assigned to your subcontractor crews.",
    metrics: [
      { label: "Jobs assigned", value: "14" },
      { label: "Awaiting report", value: "3" },
    ],
    sections: baseSections([
      {
        id: "sc-1",
        title: "Northshore Apartments",
        subtitle: "Need measurements uploaded",
        meta: "Due tomorrow",
        status: "Upload data",
      },
      {
        id: "sc-2",
        title: "Springfield Estate",
        subtitle: "Inspection flagged inverter issues",
        meta: "Review photos",
        status: "Follow-up",
      },
    ]),
    actions: ["Upload photo set"],
  },
  "project-management": {
    moduleId: "project-management",
    title: "Project Management",
    description: "Connect the dots across sales, engineering, and installations.",
    metrics: [
      { label: "Projects at risk", value: "5", trend: "+1", trendDirection: "up" },
      { label: "In delivery", value: "37", trend: "+4", trendDirection: "up" },
    ],
    sections: [
      {
        title: "Critical path",
        items: [
          {
            id: "pm-1",
            title: "Grid application backlog",
            subtitle: "AusNet · 8 pending approvals",
            meta: "Escalated to compliance",
            status: "Expedite",
          },
          {
            id: "pm-2",
            title: "East Gippsland roll-out",
            subtitle: "3 jobs delayed by storms",
            meta: "Need revised dates",
            status: "Re-plan",
          },
        ],
      },
    ],
    actions: ["Export schedule", "Share timeline"],
  },
  rebate: {
    moduleId: "rebate",
    title: "Rebate & Compliance",
    description: "Ensure documentation is ready for STC and government programs.",
    metrics: [
      { label: "Submissions waiting", value: "9", trend: "+2", trendDirection: "up" },
      { label: "Approvals this week", value: "28" },
    ],
    sections: baseSections([
      {
        id: "rebate-1",
        title: "Lang downsizing rebate",
        subtitle: "Missing performance cert",
        meta: "Needs upload by Friday",
        status: "Pending",
      },
      {
        id: "rebate-2",
        title: "Community battery · Bendigo",
        subtitle: "Awaiting council sign-off",
        meta: "Follow up sent",
        status: "Waiting",
      },
    ]),
    actions: ["Generate compliance pack"],
  },
  installation: {
    moduleId: "installation",
    title: "Installation Day",
    description: "Give crews precise run sheets and communicate blockers live.",
    metrics: [
      { label: "Crews on-site", value: "9" },
      { label: "Rollovers", value: "2" },
    ],
    sections: [
      {
        title: "Today's crews",
        items: [
          {
            id: "inst-1",
            title: "Crew 4 · Mornington",
            subtitle: "Enphase IQ8 + Tesla Powerwall",
            meta: "Roof pitch 22°, start 7:30am",
            status: "En route",
          },
          {
            id: "inst-2",
            title: "Crew 7 · Ballarat",
            subtitle: "Fronius GEN24 + BYD battery",
            meta: "Need lift permit",
            status: "Check-in at 9am",
          },
        ],
      },
    ],
    actions: ["Share run sheet"],
  },
  "on-field-calendar": {
    moduleId: "on-field-calendar",
    title: "Field Calendar",
    description: "Consolidated roster of roofers, electricians and site visits.",
    metrics: [
      { label: "Crew utilization", value: "86%" },
      { label: "Weather holds", value: "1" },
    ],
    sections: baseSections([
      {
        id: "cal-1",
        title: "Wednesday",
        subtitle: "11 installs · 4 site visits",
        meta: "South region heavy",
        status: "Balanced",
      },
      {
        id: "cal-2",
        title: "Thursday",
        subtitle: "8 installs · 6 site visits",
        meta: "Storm warning 3PM",
        status: "Monitor",
      },
    ]),
  },
  inspection: {
    moduleId: "inspection",
    title: "Inspection & Grid",
    description: "Grid approvals and post-install quality audits.",
    metrics: [
      { label: "Awaiting inspector", value: "6" },
      { label: "Passed this week", value: "14" },
    ],
    sections: [
      {
        title: "Inspection queue",
        items: [
          {
            id: "insp-1",
            title: "Hudson · Port Melbourne",
            subtitle: "Meter upgrade pending",
            meta: "Assign to inspector Lisa",
            status: "Schedule",
          },
          {
            id: "insp-2",
            title: "Araujo · Narre Warren",
            subtitle: "Need grid-prep photos",
            meta: "Upload before Friday",
            status: "Chase photos",
          },
        ],
      },
    ],
  },
  billing: {
    moduleId: "billing",
    title: "Billing & Payments",
    description: "Progress claims, milestone invoices and payouts.",
    metrics: [
      { label: "Pending invoices", value: "18" },
      { label: "Collected MTD", value: "$1.2M" },
    ],
    sections: [
      {
        title: "Invoices to chase",
        subtitle: "Ordered by amount",
        items: [
          {
            id: "bill-1",
            title: "Invoice #58214",
            subtitle: "Oakleigh Battery Program",
            meta: "$42,800 · Due 2 days ago",
            status: "Follow up",
          },
          {
            id: "bill-2",
            title: "Invoice #58255",
            subtitle: "Jemena Network Upgrades",
            meta: "$19,400 · Due today",
            status: "Send reminder",
          },
        ],
      },
    ],
    actions: ["Export to Xero"],
  },
  resources: {
    moduleId: "resources",
    title: "Resource Management",
    description: "Track equipment, inventory and contractor availability.",
    metrics: [
      { label: "Critical stock", value: "3 alerts" },
      { label: "Available crews", value: "4" },
    ],
    sections: baseSections([
      {
        id: "res-1",
        title: "Enphase IQ8 micro",
        subtitle: "24 in stock · reorder at 40",
        meta: "Shipment arrives Friday",
        status: "Expedite",
      },
      {
        id: "res-2",
        title: "Tesla Powerwall",
        subtitle: "6 in warehouse",
        meta: "Lead time 14 days",
        status: "Allocate",
      },
    ]),
  },
  approvals: {
    moduleId: "approvals",
    title: "Approvals",
    description: "One queue for purchase orders, rebates and payroll exceptions.",
    metrics: [
      { label: "Waiting", value: "12" },
      { label: "SLA risk", value: "3" },
    ],
    sections: [
      {
        title: "Needs sign-off",
        items: [
          {
            id: "ap-1",
            title: "PO-9431 · Switchboard upgrade",
            subtitle: "Operations · $4,890",
            meta: "Raised by Emily · 3h ago",
            status: "Approve",
          },
          {
            id: "ap-2",
            title: "Payroll exception · Field pod 2",
            subtitle: "Travel adjustment",
            meta: "Raised by Liam",
            status: "Review",
          },
        ],
      },
    ],
  },
  payroll: {
    moduleId: "payroll",
    title: "Payroll",
    description: "Automate allowances and per-job payouts across teams.",
    metrics: [
      { label: "This cycle", value: "$214K" },
      { label: "Exceptions", value: "5" },
    ],
    sections: baseSections([
      {
        id: "pay-1",
        title: "Crew 4 overtime",
        subtitle: "6.5 hours flagged",
        meta: "Needs manager approval",
        status: "Pending",
      },
      {
        id: "pay-2",
        title: "Sales commission batch",
        subtitle: "Week 43 incentives",
        meta: "Auto-calculated",
        status: "Ready",
      },
    ]),
    actions: ["Export to Xero"],
  },
  attendance: {
    moduleId: "attendance",
    title: "Attendance",
    description: "Mobile-first check-in that syncs with payroll and HR.",
    metrics: [
      { label: "Check-ins today", value: "138" },
      { label: "Exceptions", value: "4" },
    ],
    sections: [
      {
        title: "Exceptions",
        items: [
          {
            id: "att-1",
            title: "Rafael Costa",
            subtitle: "No geo tag · Sales",
            meta: "Check-in 06:32 AM",
            status: "Verify",
          },
          {
            id: "att-2",
            title: "Ava Wilson",
            subtitle: "Missed break",
            meta: "On-field pod 5",
            status: "Review",
          },
        ],
      },
    ],
  },
};

export const subcontractorJobs: ModuleEntry[] = [
  {
    id: "job-1",
    title: "Hudson install",
    subtitle: "Panels + Battery · Due Thu",
    meta: "Need photos uploaded",
    status: "In progress",
  },
  {
    id: "job-2",
    title: "Fairfield switchboard",
    subtitle: "Requires level 2 electrician",
    meta: "Schedule Friday",
    status: "Awaiting parts",
  },
];

export const inspectorQueue: ModuleEntry[] = [
  {
    id: "insp-3",
    title: "Griffin townhouse",
    subtitle: "Inverter serial mismatch",
    meta: "Need revisit",
    status: "Rebook",
  },
  {
    id: "insp-4",
    title: "Miller warehouse",
    subtitle: "Battery compliance pending",
    meta: "Docs sent yesterday",
    status: "Review",
  },
];

