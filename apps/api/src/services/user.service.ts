import { UserRepository } from "../repositories/user.repository";
import type { InferInsertModel } from "drizzle-orm";
import { users } from "../db/schema/user.schema";

type NewUser = InferInsertModel<typeof users>;

export class UserService {
  static async getAll() {
    const users = await UserRepository.findAll();
    return users.map((u) => {
      const { passwordHash, ...userWithoutPassword } = u as any;
      return userWithoutPassword;
    });
  }

  static async getById(id: string) {
    const user = await UserRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    const { passwordHash, ...userWithoutPassword } = user as any;
    return userWithoutPassword;
  }

  static async create(data: Partial<NewUser> & { password?: string }) {
    let passwordHash = "";
    if (data.password) {
      passwordHash = await Bun.password.hash(data.password);
    } else {
      // Default fallback password if none provided
      passwordHash = await Bun.password.hash("password");
    }

    const result = await UserRepository.create({
      email: data.email!,
      roleId: data.roleId!,
      isActive: data.isActive ?? true,
      passwordHash,
    } as NewUser);

    const { passwordHash: _, ...userWithoutPassword } = result as any;
    return userWithoutPassword;
  }

  static async update(id: string, data: Partial<NewUser> & { password?: string }) {
    await UserService.getById(id); // Ensure exists

    const updateData: Partial<NewUser> = { ...data };
    if (data.password) {
      updateData.passwordHash = await Bun.password.hash(data.password);
      delete (updateData as any).password;
    }

    const result = await UserRepository.update(id, updateData);
    const { passwordHash: _, ...userWithoutPassword } = result as any;
    return userWithoutPassword;
  }

  static async delete(id: string) {
    await UserService.getById(id); // Ensure exists
    return await UserRepository.delete(id);
  }
}
