// Christmas Day Bitcoin Call: writes the forecast to /output/entry.txt.
// Node 22, standard library only, no network, no clock reads, deterministic:
// the text is a constant, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Bitcoin trades near $47,000 on Dec 7, up 7% in a day after crashing from $59,600 on Nov 30 to $40,953 over the Dec 6 weekend, its lowest since Jan 2024. A Dec 2-3 US post-quantum advisory triggered the sell-off, and liquidity is tight: the 10-year Treasury near 5.1%, the dollar near 105. US spot ETFs lost $715.6M on Dec 3, the worst day in six months, after a record $6.2B November outflow; $2.2B of longs were liquidated Dec 3-4 and futures open interest fell 18% to $35.5B. Funding is now near-neutral, so forced selling is spent; the Dec 9 Fed decision, a 25bp hike priced 94%, is the next catalyst. Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence 55%. Wrong if BTC closes below $43,400, the Fed surprises hawkish, or ETF outflows top $500M a day.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
