import { RoleRepository } from "../repositories/role.repository";
import type { InferInsertModel } from "drizzle-orm";
import { roles } from "../db/schema/role.schema";

type NewRole = InferInsertModel<typeof roles>;

export class RoleService {
  static async getAll() {
    return await RoleRepository.findAll();
  }

  static async getById(id: string) {
    const role = await RoleRepository.findById(id);
    if (!role) {
      throw new Error("Role not found");
    }
    return role;
  }

  static async create(data: NewRole) {
    return await RoleRepository.create(data);
  }

  static async update(id: string, data: Partial<NewRole>) {
    await RoleService.getById(id); // Ensure exists
    return await RoleRepository.update(id, data);
  }

  static async delete(id: string) {
    await RoleService.getById(id); // Ensure exists
    return await RoleRepository.delete(id);
  }
}
