import { useWallet } from './hooks/useWallets';
import { StakeTool } from './components/Staketool';
import { LicenseRequest } from './components/LicenseRequest';
import { SUPPORTED_CHAIN_ID, SUPPORTED_CHAIN_NAME } from './configs';

function App() {
  const { account, signer, chainId, connectWallet, switchNetwork } = useWallet();

  const handleNetworkCheck = async () => {
    if (chainId !== SUPPORTED_CHAIN_ID) {
      await switchNetwork(SUPPORTED_CHAIN_ID);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">SkillChain Marketplace</h1>

      {!account ? (
        <button
          onClick={connectWallet}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Connect Wallet
        </button>
      ) : (
        <>
          <div className="mb-4 p-4 bg-gray-100 rounded">
            <p>Connected: {account}</p>
            <p>Network: {chainId === SUPPORTED_CHAIN_ID ? SUPPORTED_CHAIN_NAME : 'Wrong network'}</p>
            {chainId !== SUPPORTED_CHAIN_ID && (
              <button
                onClick={handleNetworkCheck}
                className="bg-yellow-500 text-white px-4 py-2 rounded mt-2"
              >
                Switch to {SUPPORTED_CHAIN_NAME}
              </button>
            )}
          </div>

          {chainId === SUPPORTED_CHAIN_ID && signer && (
            <>
              <StakeTool signer={signer} account={account} />
              <LicenseRequest signer={signer} account={account} />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
