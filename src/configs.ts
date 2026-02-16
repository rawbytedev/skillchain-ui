import process from "process";

// Contract addresses – update after deployment to Sepolia
export const CONTRACT_ADDRESSES = {
  skillToken: "0x5FbDB2315678afecb367f032d93F642f64180aa3",   // Hardhat default
  stakingNFT: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
  licenseNFT: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
};

export const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8080";

// Chain configuration
export const SUPPORTED_CHAIN_ID = 31337; // Hardhat local; change to 11155111 for Sepolia
export const SUPPORTED_CHAIN_NAME = "Hardhat Local";
export const RPC_URL = "http://localhost:8545";
