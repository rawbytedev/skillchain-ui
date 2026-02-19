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
    <div className="container animate-fade-in">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-3">
          <span className="gradient-text">SkillChain</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Decentralized Skill Verification & Marketplace</p>
      </header>

      {!account ? (
        <div className="card text-center py-16">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Secure Gateway</h2>
          <p className="mb-10 text-slate-500 max-w-md mx-auto">Connect your decentralized wallet to access the marketplace, verify credentials, and manage your professional skills.</p>
          <button
            onClick={connectWallet}
            className="btn-primary px-10 py-4 text-lg"
          >
            Connect MetaMask
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="card p-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                {account.slice(2, 4).toUpperCase()}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Active Account</p>
                <p className="font-mono text-blue-500 font-bold">{account.slice(0, 8)}...{account.slice(-6)}</p>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Network Status</p>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${chainId === SUPPORTED_CHAIN_ID ? "bg-green-500 animate-pulse" : "bg-red-500"}`}></span>
                <p className={`font-bold ${chainId === SUPPORTED_CHAIN_ID ? "text-green-500" : "text-red-500"}`}>
                  {chainId === SUPPORTED_CHAIN_ID ? SUPPORTED_CHAIN_NAME : "Switch Required"}
                </p>
              </div>
            </div>
          </div>

          {chainId !== SUPPORTED_CHAIN_ID && (
            <div className="card border-red-500/50 bg-red-500/5 backdrop-blur-md border-2">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-red-500 rounded-lg text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-red-600 dark:text-red-400 font-bold text-xl mb-1">Network Action Required</h3>
                  <p className="text-slate-600 dark:text-red-400/80 mb-6">Your wallet is connected to the wrong network. Please switch to {SUPPORTED_CHAIN_NAME} to continue.</p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={handleNetworkCheck}
                      className="btn-primary bg-red-600 hover:bg-red-700 shadow-red-500/20 px-8"
                    >
                      Switch Network
                    </button>
                    <button
                      onClick={handleAddSepolia}
                      className="btn-secondary px-8"
                    >
                      Add to MetaMask
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {chainId === SUPPORTED_CHAIN_ID && signer && (
            <div className="grid grid-cols-1 gap-12 pt-4">
              <section className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold shadow-blue-500/20 shadow-lg">1</div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-white">Stake & List</h2>
                </div>
                <StakeTool signer={signer} account={account} />
              </section>

              <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold shadow-emerald-500/20 shadow-lg">2</div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-white">Licensing</h2>
                </div>
                <LicenseRequest signer={signer} account={account} />
              </section>
            </div>
          )}
        </div>
      )}
      
      <footer className="mt-20 py-10 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; 2026 SkillChain Protocol. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
