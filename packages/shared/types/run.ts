export interface Run {
  id: string;

  isId: "IS2" | "IS3" | "IS4" | "IS5" | "IS6";

  difficulty: number;

  result: "WIN" | "LOSE";

  score?: number;

  operators: string[];

  createdAt: string;
}
