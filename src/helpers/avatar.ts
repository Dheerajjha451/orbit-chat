import type { Avatar } from '../types/avatar';
import type { SymbolName } from '../lib/symbols';

export function createAvatar(name: string, symbol: SymbolName): Avatar {
  return { id: crypto.randomUUID(), name: name.trim(), symbol };
}
