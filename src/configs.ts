// Contract addresses – update after deployment to Sepolia
export const CONTRACT_ADDRESSES = {
  skillToken: "0x74ebE60854a4760656C8Afbb5a544BFa6339BA8a",
  stakingNFT: "0xc184f10Ae70DDa08D72fff8839fECfC6aFA745Cf",
  licenseNFT: "0x06A391E1b83501129EAD2640C6CC9447De64A6Ba",
};

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

// Chain configuration
export const SUPPORTED_CHAIN_ID = 11155111; // Sepolia
export const SUPPORTED_CHAIN_NAME = "Sepolia Testnet";
export const RPC_URL = "https://eth-sepolia-testnet.api.pocket.network";
