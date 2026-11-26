import { Cat, Flame, Flower2, Ghost, MoonStar, Orbit, Rocket, Zap } from 'lucide-react';

export const symbols = {
  Ghost, Moon: MoonStar, Flower: Flower2, Orbit, Rocket, Lightning: Zap, Cat, Flame,
} as const;

export type SymbolName = keyof typeof symbols;
export const symbolNames = Object.keys(symbols) as SymbolName[];
