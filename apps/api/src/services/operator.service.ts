import {
  OperatorRepository,
  type OperatorQueryParams,
} from "../repositories/operator.repository";
import { type InferInsertModel } from "drizzle-orm";
import { operators } from "../db/schema/operator.schema";

type NewOperator = InferInsertModel<typeof operators>;

export class OperatorService {
  static async getAll(params: OperatorQueryParams = {}) {
    return await OperatorRepository.findAll(params);
  }

  static async getById(id: string) {
    return await OperatorRepository.findById(id);
  }

  static async create(data: NewOperator) {
    return await OperatorRepository.create(data);
  }

  static async update(id: string, data: Partial<NewOperator>) {
    return await OperatorRepository.update(id, data);
  }

  static async delete(id: string) {
    return await OperatorRepository.delete(id);
  }
  static async importOperators(json: any) {
    const operatorsToInsert: NewOperator[] = [];

    for (const [key, item] of Object.entries<any>(json)) {
      if (!key.startsWith("char_")) continue;

      if (item.appellation) {
        // Rarity usually comes as 'TIER_6', 'TIER_5', etc. Convert to integer 1-6.
        let parsedRarity = item.rarity;
        if (
          typeof item.rarity === "string" &&
          item.rarity.startsWith("TIER_")
        ) {
          parsedRarity = parseInt(item.rarity.replace("TIER_", ""), 10);
        }

        operatorsToInsert.push({
          name: item.appellation,
          codeName: key,
          rarity: parsedRarity,
          profession: item.profession.toLowerCase(),
          subProfession: item.subProfessionId,
          isCNOnly: false,
        });
      }
    }

    const BATCH_SIZE = 100;
    if (operatorsToInsert.length > 0) {
      for (let i = 0; i < operatorsToInsert.length; i += BATCH_SIZE) {
        const batch = operatorsToInsert.slice(i, i + BATCH_SIZE);
        await OperatorRepository.insertMany(batch);
      }
    }

    return {
      inserted: operatorsToInsert.length,
    };
  }
}
