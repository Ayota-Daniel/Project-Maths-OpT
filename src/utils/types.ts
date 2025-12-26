export type Level = {
  levelNumber: number;
  question: string;
  solution: string[];
  constraints: string[];
  scrore: number;
  factorX: number;
  constraintFunction?: (constraints: string[]) => boolean;
};
