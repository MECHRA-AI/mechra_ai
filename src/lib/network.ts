import token from '@/content/token.json';

export const network = {
  id: 99901,
  hexId: "0x1863d",
  name: "Elysium",
  rpcUrl:
    process.env.NEXT_PUBLIC_ELYSIUM_RPC_URL ||
    "https://rpc.elysium.kinetiq.xyz",
  explorerUrl: "https://elysium.kinetiq.xyz",
  nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
} as const;

// The token address is supplied by the project owner. Fleet contracts are configured separately.
export const contracts = {
  token: token.address,
  registry: null,
  staking: null,
  burnVault: null,
} as const;

export const tokenExplorerUrl = `${network.explorerUrl}/address/${contracts.token}`;
