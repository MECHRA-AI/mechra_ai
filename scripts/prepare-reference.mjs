/** Capture the public reference markup as editable, server-rendered content.
 * No original application bundles, RPC requests, or wallet code are shipped.
 */
import fs from 'node:fs/promises';
await fs.mkdir('src/content', { recursive: true });
await fs.mkdir('public/brand', { recursive: true });
await fs.mkdir('src/styles', { recursive: true });
const adapt = (html) => html
  .replace(/\/passport\/0x[a-fA-F0-9]{64}/g, '/passport/example-machine')
  .replaceAll('https://robinhoodchain.blockscout.com', 'https://elysium.kinetiq.xyz')
  .replaceAll('https://explorer.testnet.chain.robinhood.com', 'https://elysium.kinetiq.xyz')
  .replaceAll('https://rpc.mainnet.chain.robinhood.com', 'https://rpc.elysium.kinetiq.xyz')
  .replaceAll('https://rpc.testnet.chain.robinhood.com', 'https://rpc.elysium.kinetiq.xyz')
  .replace(/https:\/\/arbiscan\.io\/(?:address|tx)\/[^"\s<]+/g, '/token')
  .replace(/https:\/\/app\.safe\.global\/home\?safe=rh:[^"\s<]*/g, '/fleet')
  .replaceAll('Robinhood Chain', 'Elysium').replaceAll('ROBINHOOD CHAIN', 'ELYSIUM')
  .replaceAll('Robinhood', 'Elysium').replaceAll('robinhood', 'elysium')
  .replaceAll('ROBINHOOD', 'ELYSIUM')
  .replaceAll('46630', '99801').replaceAll('4663', '99901')
  .replaceAll('PRODUCTION STAGE 1', 'PREVIEW BUILD')
  .replaceAll('The first DePIN infrastructure on Elysium.', 'DePIN infrastructure for Elysium.')
  .replaceAll('LIVE ON PONS V2', 'ELYSIUM DEPLOYMENT PLANNED')
  .replaceAll('LIVE ON-CHAIN', 'PREVIEW BUILD')
  .replaceAll('LIVE ONCHAIN DATA', 'ILLUSTRATIVE PASSPORT')
  .replaceAll('0 ETH', '0 HYPE').replaceAll('hold ETH balances', 'hold HYPE balances')
  .replaceAll('LIVE TOKEN CONTRACT', 'TOKEN DEPLOYMENT PENDING')
  .replaceAll('Buy on Pons', 'Launch venue pending')
  .replaceAll('Pons built-in buyback is locked for 5 years and not burned, so HEPH uses its own CreatorFeeSplitter.', 'The Elysium edition plans a dedicated CreatorFeeSplitter for transparent buyback accounting.')
  .replaceAll('Bonding curve first, then it graduates to a permanently locked Uniswap v4 pool. 1% fee per trade, 30% to Pons, paid in the pair asset.', 'Elysium launch mechanics and liquidity venue will be published with the deployment configuration.')
  .replaceAll('No extra creator tax on top of the Pons fee.', 'Any launch venue fees will be disclosed before deployment.')
  .replaceAll('30% of Pons creator fee', '30% of proposed creator fees')
  .replaceAll('LIVE ANCHORING ACTIVE', 'MEMORY PROTOCOL PREVIEW')
  .replaceAll('Loading settlement ledger...', 'No Elysium settlement contract configured.')
  .replaceAll('Loading partner submissions...', 'Elysium partner submissions open after deployment.')
  .replaceAll('All on-chain proofs verified on Elysium Mainnet.', 'Elysium edition preview. Live verification becomes available after deployment.')
  .replaceAll('Elysium is a rollup at Stage 0; see L2BEAT for its trust assumptions.', 'Review the Elysium network documentation for its trust assumptions before using deployed contracts.')
  .replaceAll('Connecting to RPC...', 'Preview · no deployment configured')
  .replaceAll('LIVE ELYSIUM', 'ELYSIUM PREVIEW')
  .replaceAll('Pons V2', 'Elysium launch venue (TBD)')
  .replaceAll('Pons V2', 'Elysium launch venue (TBD)')
  .replace(/https:\/\/elysium\.kinetiq\.xyz\/(?:address|token|tx)\/[^"\s<]+/g, 'https://elysium.kinetiq.xyz')
  .replace(/0x[a-fA-F0-9]{40,64}/g, 'DEPLOYMENT_PENDING')
  .replace(/0x[a-fA-F0-9]{4,}(?:…|\.{2,})[a-fA-F0-9]*/g, 'DEPLOYMENT_PENDING')
  .replaceAll('GENUINE CONTRACT AUTHENTICATION', 'ELYSIUM DEPLOYMENT STATUS')
  .replaceAll('BYTECODE VERIFIED ✓', 'DEPLOYMENT PENDING')
  .replaceAll('Official $HEPH Token', '$HEPH on Elysium')
  .replaceAll('This is the only official $HEPH contract.', 'The Elysium $HEPH deployment is pending.')
  .replaceAll('Any other token using our name, ticker, or logo on Elysium or other networks is an unauthorized copycat. Always verify the exact contract address below before trading or approving balances.', 'No token address is configured for this edition. Contract details will appear here after deployment.')
  .replaceAll('Verified on Elysium.', 'Elysium deployment is pending.')
  .replace(/Honest market note:[\s\S]*?<\/p>/g, 'Elysium rollout starts with one niche and one pilot partner, then expands to additional fleets.</p>')
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/\s(?:value|checked)="[^"]*"/g, '')
  .replace(/\snoValidate=""/g, '')
  .replace(/class="([^"]*\bswarm-target\b[^"]*)"/g, (_, c) => `class="${c} swarm-revealed"`)
  .replaceAll('HEPH - Hook for Embodied Physical Hardware', 'MECHRA · Machine Economy on Elysium')
  .replaceAll('HEPH', 'MECHRA')
  .replaceAll('https://x.com/heph_ai', 'https://x.com/mechra_ai')
  .replaceAll('https://www.hephfleet.tech', 'https://mechra.xyz')
  .replaceAll('https://api.hephfleet.tech', 'https://api.mechra.xyz')
  .replaceAll('heph_ai', 'mechra_ai')
  .replaceAll('hephfleet.tech', 'mechra.xyz');

const files = (await fs.readdir('reference')).filter(x => x.endsWith('.html') && x !== 'readable.html');
const content = {};
for (const file of files) {
  const raw = await fs.readFile('reference/' + file, 'utf8');
  const main = raw.match(/<main[\s\S]*?<\/main>/)?.[0] || (file === 'token.html' ? '<main class="view on">'+raw.slice(raw.indexOf('</header>')+9,raw.indexOf('<footer'))+'</main>' : null);
  if (!main) continue;
  const route = file.replace('.html', '').replaceAll('__', '/').replace(/passport\/0x[a-fA-F0-9]{64}/g,'passport/example-machine');
  content[route === 'index' ? '/' : '/' + route] = adapt(main);
}
await fs.writeFile('src/content/pages.json', JSON.stringify(content, null, 2));
const home = await fs.readFile('reference/index.html', 'utf8');
await fs.writeFile('src/content/footer.html', adapt(home.match(/<footer[\s\S]*?<\/footer>/)[0]));
await fs.copyFile('reference/heph-mark.png', 'public/brand/heph-mark.png');
await fs.copyFile('reference/favicon.ico', 'public/favicon.ico');
await fs.copyFile('reference/8bb9926ccc7617f9.css', 'src/styles/reference.css');
console.log(`Prepared ${Object.keys(content).length} pages.`);
