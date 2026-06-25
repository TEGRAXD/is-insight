import { IsThemeRepository, type IsThemeQueryParams } from "../repositories/is_theme.repository";
import { type InferInsertModel } from "drizzle-orm";
import { isThemes } from "../db/schema/is_theme.schema";

type NewIsTheme = InferInsertModel<typeof isThemes>;

export class IsThemeService {
  static async getAll(params: IsThemeQueryParams = {}) {
    return await IsThemeRepository.findAll(params);
  }

  static async getById(id: string) {
    return await IsThemeRepository.findById(id);
  }

  static async create(data: NewIsTheme) {
    return await IsThemeRepository.create(data);
  }

  static async update(id: string, data: Partial<NewIsTheme>) {
    return await IsThemeRepository.update(id, data);
  }

  static async delete(id: string) {
    return await IsThemeRepository.delete(id);
  }
}
