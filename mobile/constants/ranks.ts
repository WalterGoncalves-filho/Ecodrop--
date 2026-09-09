export type EloInfo = {
  elo: number;
  nome: string;
  xpMinimo: number;
  icone: string;
  cor: string;
};

export const ELOS: EloInfo[] = [
  { elo: 1, nome: 'Semente', xpMinimo: 0, icone: '🌱', cor: '#a3d977' },
  { elo: 2, nome: 'Broto', xpMinimo: 50, icone: '🌿', cor: '#66bb6a' },
  { elo: 3, nome: 'Árvore', xpMinimo: 150, icone: '🌳', cor: '#43a047' },
  { elo: 4, nome: 'Floresta', xpMinimo: 400, icone: '🌲', cor: '#2e7d32' },
  { elo: 5, nome: 'Guardião da Amazônia', xpMinimo: 800, icone: '🦜', cor: '#1b5e20' },
  { elo: 6, nome: 'Lenda Ecológica', xpMinimo: 1500, icone: '🌍', cor: '#ffd700' },
];

export function getEloInfo(elo: number): EloInfo | undefined {
  return ELOS.find(e => e.elo === elo);
}

export function getEloByXp(xpMensal: number): EloInfo {
  let currentElo = ELOS[0];
  for (const elo of ELOS) {
    if (xpMensal >= elo.xpMinimo) {
      currentElo = elo;
    } else {
      break;
    }
  }
  return currentElo;
}
