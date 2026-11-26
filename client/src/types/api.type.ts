import { TaskPriorityEnumType, TaskStatusEnumType } from "@/constant";

export type loginType = {
  email: string;
  password: string;
};

export type registerType = {
  name: string;
  email: string;
  password: string;
};

export type UserType = {
  _id: string;
  name: string;
  email: string;
  profilePicture?: string | null;
  isActive: boolean;
  lastLogin?: string | null;
  createdAt: string;
  updatedAt: string;
  currentWorkspace?: string | WorkspaceType | null;
};

export type RoleType = {
  _id: string;
  name: string;
  permissions: string[];
};

export type MemberType = {
  _id: string;
  userId: string | UserType;
  workspaceId: string;
  role: RoleType;
  joinedAt: string;
  name: string;
  profilePicture?: string | null;
};

export type WorkspaceType = {
  _id: string;
  name: string;
  description?: string;
  owner: string;
  inviteCode: string;
  createdAt: string;
  updatedAt: string;
};

export type WorkspaceWithMembersType = WorkspaceType & {
  members: MemberType[];
};

export type ProjectType = {
  _id: string;
  name: string;
  description: string;
  emoji: string;
  workspace: string;
  createdBy: UserType;
  createdAt: string;
  updatedAt: string;
};

export type TaskType = {
  _id: string;
  title: string;
  description?: string;
  project: ProjectType;
  workspace: string;
  status: TaskStatusEnumType;
  priority: TaskPriorityEnumType;
  assignedTo?: UserType | null;
  dueDate?: string | null;
  createdBy: UserType;
  createdAt: string;
  updatedAt: string;
};

export type PaginationType = {
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  skip: number;
  limit: number;
};

// ---- Response Types ----

export type LoginResponseType = {
  message: string;
  user: UserType;
};

export type CurrentUserResponseType = {
  user: UserType;
};

export type AllWorkspaceResponseType = {
  workspaces: WorkspaceType[];
};

export type WorkspaceByIdResponseType = {
  workspace: WorkspaceWithMembersType;
};

export type CreateWorkspaceResponseType = {
  message: string;
  workspace: WorkspaceType;
};

export type AllMembersInWorkspaceResponseType = {
  members: MemberType[];
  roles: RoleType[];
};

export type AnalyticsResponseType = {
  analytics: Record<string, number>;
};

export type ProjectResponseType = {
  message: string;
  project: ProjectType;
};

export type AllProjectResponseType = {
  projects: ProjectType[];
  pagination: PaginationType;
};

export type AllTaskResponseType = {
  tasks: TaskType[];
  pagination: PaginationType;
};

// ---- Payload Types ----

export type CreateWorkspaceType = {
  name: string;
  description?: string;
};

export type EditWorkspaceType = {
  workspaceId: string;
  data: Partial<CreateWorkspaceType>;
};

export type ChangeWorkspaceMemberRoleType = {
  workspaceId: string;
  data: { memberId: string; roleId: string };
};

export type CreateProjectPayloadType = {
  workspaceId: string;
  data: { name: string; description?: string; emoji?: string };
};

export type EditProjectPayloadType = {
  projectId: string;
  workspaceId: string;
  data: { name?: string; description?: string; emoji?: string };
};

export type ProjectByIdPayloadType = {
  workspaceId: string;
  projectId: string;
};

export type AllProjectPayloadType = {
  workspaceId: string;
  pageSize?: number;
  pageNumber?: number;
  skip?: boolean;
};

export type CreateTaskPayloadType = {
  workspaceId: string;
  projectId: string;
  data: {
    title: string;
    description?: string;
    status?: TaskStatusEnumType;
    priority?: TaskPriorityEnumType;
    assignedTo?: string;
    dueDate?: string;
  };
};

export type EditTaskPayloadType = {
  taskId: string;
  projectId: string;
  workspaceId: string;
  data: Partial<CreateTaskPayloadType["data"]>;
};

export type AllTaskPayloadType = {
  workspaceId: string;
  keyword?: string;
  projectId?: string;
  assignedTo?: string;
  priority?: string;
  status?: string;
  dueDate?: string;
  pageNumber?: number;
  pageSize?: number;
};
