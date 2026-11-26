import { symbols, type SymbolName } from '../../lib/symbols';

export function AvatarBadge({ symbol }: { symbol: SymbolName }) {
  const Icon = symbols[symbol];
  return <span className="avatar-badge" aria-hidden="true"><Icon size={23} strokeWidth={1.8} /></span>;
}
