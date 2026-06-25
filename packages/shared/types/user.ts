export interface User {
  id: string;
  email: string;
  roleId: string;
  isActive: boolean;
  role?: {
    id: string;
    name: string;
  };
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CreateUserDTO {
  email: string;
  password?: string;
  roleId: string;
  isActive?: boolean;
}

export type UpdateUserDTO = Partial<CreateUserDTO>;
