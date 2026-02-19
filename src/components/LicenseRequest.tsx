import { useState } from "react";
import { ethers } from "ethers";
import { requestLicense, verifyAccess } from "../services/backend";
import { useContract } from "../hooks/useContract";

interface Props {
  signer: ethers.JsonRpcSigner;
  account: string;
}

export function LicenseRequest({ signer, account }: Props) {
  const { licenseNFT } = useContract(signer);
  const [toolId, setToolId] = useState("");
  const [loading, setLoading] = useState(false);
  const [licenseInfo, setLicenseInfo] = useState<any>(null);
  const [mintTx, setMintTx] = useState("");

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
      const sig = licenseInfo.signature;
      if (!sig) throw new Error("Signature missing from license info");

      // Ensure each component has 0x prefix
      const r = sig.r.startsWith("0x") ? sig.r : "0x" + sig.r;
      const s = sig.s.startsWith("0x") ? sig.s : "0x" + sig.s;
      let v = sig.v;
      if (typeof v === "number") {
        v = v.toString(16);
      }
      if (!v.startsWith("0x")) {
        v = "0x" + v;
      }

      // Combine into a single 65-byte signature
      const signature = ethers.concat([
        ethers.getBytes(r),
        ethers.getBytes(s),
        ethers.getBytes(v),
      ]);

      // Price is already in wei as a string
      const priceWei = ethers.parseUnits(licenseInfo.price, "wei");

      const tx = await licenseNFT.mintLicense(
        licenseInfo.tool_id,
        licenseInfo.expires_at,
        licenseInfo.nonce,
        signature,
        { value: priceWei },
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
    <div className="card animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white">License Management</h3>
        <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold uppercase tracking-widest">Access Control</div>
      </div>
      
      <div className="space-y-6">
        <div>
          <label>Target Tool ID</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter numerical ID"
              value={toolId}
              onChange={(e) => setToolId(e.target.value)}
              className="pl-10"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={handleRequestLicense}
            disabled={loading}
            className="btn-success py-4"
          >
            {loading ? 'Requesting...' : 'Request License'}
          </button>
          <button
            onClick={handleVerify}
            className="btn-secondary py-4"
          >
            Verify Access
          </button>
        </div>

        {licenseInfo && (
          <div className="mt-8 p-6 bg-slate-900/40 rounded-2xl border border-slate-800 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Signed Quote</span>
              <span className="text-xs font-bold text-emerald-500">READY TO MINT</span>
            </div>
            <pre className="text-[10px] font-mono text-slate-400 mb-6 overflow-auto max-h-32 p-3 bg-black/20 rounded-lg">
              {JSON.stringify(licenseInfo, null, 2)}
            </pre>
            <button
              onClick={handleMintLicense}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-xl shadow-purple-500/20"
            >
              {loading ? 'Minting NFT...' : `Mint License (${licenseInfo.price} ETH)`}
            </button>
            {mintTx && (
              <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-xs font-mono break-all flex items-center gap-2">
                <span className="text-base">💎</span>
                <span>TX: {mintTx}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
