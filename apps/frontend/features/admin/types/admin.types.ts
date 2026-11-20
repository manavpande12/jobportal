import { RoleType } from "@/common/types/role.types";

export type UserPageRequest = {
  page?: number;
  size?: number;
  sort?: string;
};

export type UserFilterRequest = {
  search?: string;
  role?: RoleType;
  deleted?: boolean;
};

export type UserStatResponse = {
  totalUsers: number;
  jobseekers: number;
  recruiters: number;
  admins: number;
  deletedUsers: number;
};

export type UserInfoResponse = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: RoleType;
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
};

export type UserDeletionRequest = {
  deleted: boolean;
};
