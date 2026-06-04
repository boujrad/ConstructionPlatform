export const CPM_ROLES = ["OWNER", "ADMIN", "PROJECT_MANAGER", "ENGINEER", "CLIENT"] as const;
export type CpmRole = (typeof CPM_ROLES)[number];

export const PROJECT_STATUSES = ["DRAFT", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const TASK_STATUSES = ["PLANNED", "IN_PROGRESS", "BLOCKED", "DONE"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];
