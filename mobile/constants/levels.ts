export type LevelInfo = {
  level: number;
  name: string;
  minXp: number;
  bonus: number;
};

export const LEVELS: LevelInfo[] = [
  { level: 1, name: 'Iniciante Verde', minXp: 0, bonus: 0 },
  { level: 2, name: 'Coletor Ativo', minXp: 100, bonus: 0.05 },
  { level: 3, name: 'Reciclador Dedicado', minXp: 250, bonus: 0.10 },
  { level: 4, name: 'Guardião da Floresta', minXp: 500, bonus: 0.15 },
  { level: 5, name: 'Herói Amazônico', minXp: 1000, bonus: 0.20 },
];

export function getLevelInfo(xp: number): LevelInfo {
  let currentLevel = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.minXp) {
      currentLevel = level;
    } else {
      break;
    }
  }
  return currentLevel;
}

export function getProgress(xp: number): { current: number; next: number | null; percentage: number } {
  const currentLevel = getLevelInfo(xp);
  const nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1);

  if (!nextLevel) {
    return { current: xp, next: null, percentage: 100 };
  }

  const xpInCurrentLevel = xp - currentLevel.minXp;
  const xpNeededForNext = nextLevel.minXp - currentLevel.minXp;
  const percentage = (xpInCurrentLevel / xpNeededForNext) * 100;

  return {
    current: xp,
    next: nextLevel.minXp,
    percentage: Math.min(Math.max(percentage, 0), 100),
  };
}

export function getLevelName(level: number): string {
  const found = LEVELS.find(l => l.level === level);
  return found ? found.name : 'Desconhecido';
}
