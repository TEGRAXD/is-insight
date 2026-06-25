export interface Operator {
  id: string;
  codeName: string;
  name: string;
  rarity: number | null;
  profession: string | null;
  subProfession: string | null;
  isCNOnly: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
