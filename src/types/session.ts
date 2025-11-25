export type UserRole = "retailer" | "subcontractor" | "inspector";

export type RetailerTeam = "sales" | "on-field" | "project-management" | "operations";

export type ModuleId =
  | "leads-crm"
  | "site-visit"
  | "subcontractor-site-visit"
  | "project-management"
  | "rebate"
  | "installation"
  | "on-field-calendar"
  | "inspection"
  | "billing"
  | "resources"
  | "approvals"
  | "payroll"
  | "attendance";

export interface Session {
  userRole: UserRole;
  userEmail: string;
  retailerTeam: RetailerTeam | null;
  lastActive: number;
}

export interface AuthPayload {
  email: string;
  userRole: UserRole;
  team?: RetailerTeam | null;
}

