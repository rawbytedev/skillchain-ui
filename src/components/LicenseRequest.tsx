import { useState } from 'react';
import { ethers } from 'ethers';
import { requestLicense, verifyAccess } from '../services/backend';
import { useContract } from '../hooks/useContract';

interface Props {
  signer: ethers.JsonRpcSigner;
  account: string;
}

export function LicenseRequest({ signer, account }: Props) {
  const { licenseNFT } = useContract(signer);
  const [toolId, setToolId] = useState('');
  const [loading, setLoading] = useState(false);
  const [licenseInfo, setLicenseInfo] = useState<any>(null);
  const [mintTx, setMintTx] = useState('');

  const handleRequestLicense = async () => {
    setLoading(true);
    try {
      const resp = await requestLicense({
        user_address: account,
        tool_id: toolId,
      });
      setLicenseInfo(resp);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMintLicense = async () => {
    if (!licenseNFT || !licenseInfo) return;
    setLoading(true);
    try {
      const signature = ethers.concat([
        ethers.getBytes('0x' + licenseInfo.signature_r),
        ethers.getBytes('0x' + licenseInfo.signature_s),
        ethers.getBytes('0x' + licenseInfo.signature_v),
      ]);
      const tx = await licenseNFT.mintLicense(
        licenseInfo.tool_id,
        licenseInfo.expires_at,
        licenseInfo.nonce,
        signature,
        { value: ethers.parseEther(licenseInfo.price) } // price in wei string
      );
      const receipt = await tx.wait();
      setMintTx(receipt.hash);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const result = await verifyAccess(account, toolId);
    alert(JSON.stringify(result, null, 2));
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">License Management</h2>
      <input
        type="text"
        placeholder="Tool ID"
        value={toolId}
        onChange={(e) => setToolId(e.target.value)}
        className="block w-full p-2 border mb-2"
      />
      <button
        onClick={handleRequestLicense}
        disabled={loading}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2 disabled:bg-gray-400"
      >
        Request License
      </button>
      {licenseInfo && (
        <>
          <pre className="mt-2 p-2 bg-gray-100 text-xs overflow-auto">
            {JSON.stringify(licenseInfo, null, 2)}
          </pre>
          <button
            onClick={handleMintLicense}
            disabled={loading}
            className="bg-purple-500 text-white px-4 py-2 rounded mt-2 mr-2"
          >
            Mint License (pay {licenseInfo.price} ETH)
          </button>
          {mintTx && <p className="mt-2">✅ Minted: {mintTx}</p>}
        </>
      )}
      <button
        onClick={handleVerify}
        className="bg-gray-500 text-white px-4 py-2 rounded mt-2"
      >
        Verify Access
      </button>
    </div>
  );
}
