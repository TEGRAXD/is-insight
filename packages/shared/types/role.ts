export interface Role {
  id: string;
  name: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

// export type CreateRoleDTO = Pick<Role, "name">;
// export type UpdateRoleDTO = Partial<CreateRoleDTO>;
