export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  preferredLanguage?: string;
  phone?: string;
  isActive: boolean;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UsersState {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

export interface CreateUserRequest {
  email: string;
  password: string;
  role: string;
  firstName: string;
  lastName: string;
  preferredLanguage?: string;
  phone?: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  role?: string;
  preferredLanguage?: string;
  isActive?: boolean;
  phone?: string;
}

export interface ChangeRoleRequest {
  role: string;
}