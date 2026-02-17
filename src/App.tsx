import { useWallet } from "./hooks/useWallets";
import { StakeTool } from "./components/Staketool";
import { LicenseRequest } from "./components/LicenseRequest";
import { SUPPORTED_CHAIN_ID, SUPPORTED_CHAIN_NAME } from "./configs";

function App() {
  const { account, signer, chainId, connectWallet, switchNetwork, addNetwork } =
    useWallet();

  const handleNetworkCheck = async () => {
    if (chainId !== SUPPORTED_CHAIN_ID) {
      await switchNetwork(SUPPORTED_CHAIN_ID);
    }
  };

  const handleAddSepolia = async () => {
    // Convert the numeric chain ID to hex (required by MetaMask)
    const hexChainId = `0x${SUPPORTED_CHAIN_ID.toString(16)}`;
    await addNetwork({
      chainId: hexChainId,
      chainName: SUPPORTED_CHAIN_NAME,
      nativeCurrency: {
        name: "SepoliaETH",
        symbol: "SepoliaETH",
        decimals: 18,
      },
      rpcUrls: ["https://eth-sepolia-testnet.api.pocket.network"], // Replace with a reliable RPC if needed
      blockExplorerUrls: ["https://sepolia.etherscan.io"],
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl min-h-screen">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-blue-500 mb-2">SkillChain</h1>
        <p className="text-slate-500 dark:text-slate-400">Decentralized Skill Verification & Marketplace</p>
      </header>

      {!account ? (
        <div className="card text-center py-12">
          <h2 className="text-xl font-semibold mb-6">Welcome to SkillChain</h2>
          <p className="mb-8 text-slate-500">Connect your wallet to access the marketplace and manage your skills.</p>
          <button
            onClick={connectWallet}
            className="px-8 py-4 text-lg"
          >
            Connect MetaMask
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Account</p>
              <p className="font-mono text-blue-500">{account.slice(0, 6)}...{account.slice(-4)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Network</p>
              <p className={chainId === SUPPORTED_CHAIN_ID ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
                {chainId === SUPPORTED_CHAIN_ID ? SUPPORTED_CHAIN_NAME : "Wrong Network"}
              </p>
            </div>
          </div>

          {chainId !== SUPPORTED_CHAIN_ID && (
            <div className="card border-red-500 bg-red-50 dark:bg-red-900/10">
              <h3 className="text-red-600 font-bold mb-2">Network Action Required</h3>
              <p className="text-sm text-red-500 mb-4">Please switch your wallet to {SUPPORTED_CHAIN_NAME} to interact with the contracts.</p>
              <div className="flex gap-3">
                <button
                  onClick={handleNetworkCheck}
                  className="bg-red-600 hover:bg-red-700 shadow-red-500/20"
                >
                  Switch to {SUPPORTED_CHAIN_NAME}
                </button>
                <button
                  onClick={handleAddSepolia}
                  className="bg-slate-700 hover:bg-slate-800"
                >
                  Add {SUPPORTED_CHAIN_NAME}
                </button>
              </div>
            </div>
          )}

          {chainId === SUPPORTED_CHAIN_ID && signer && (
            <div className="grid grid-cols-1 gap-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">1</span>
                  Staking & Tokens
                </h2>
                <StakeTool signer={signer} account={account} />
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">2</span>
                  License Marketplace
                </h2>
                <LicenseRequest signer={signer} account={account} />
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
