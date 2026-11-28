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

// Set independently after audited contracts are deployed to the target network.
export const contracts = {
  token: null,
  registry: null,
  staking: null,
  burnVault: null,
} as const;
