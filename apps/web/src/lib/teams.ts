export interface TeamMember {
  id: string;
  email: string;
  role: TeamRole;
  permissions: Permission[];
  twoFactorEnabled: boolean;
  lastActive: Date;
}

export interface Team {
  id: string;
  name: string;
  organizationId: string;
  members: TeamMember[];
  workflows: ApprovalWorkflow[];
}
