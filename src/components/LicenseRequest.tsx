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
    <div className="card">
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">
        License Management
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">
            Tool ID
          </label>
          <input
            type="text"
            placeholder="Enter Tool ID"
            value={toolId}
            onChange={(e) => setToolId(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleRequestLicense}
            disabled={loading}
            className="flex-1 min-w-[150px] bg-emerald-600 hover:bg-emerald-700"
          >
            Request License
          </button>
          <button
            onClick={handleVerify}
            className="flex-1 min-w-[150px] bg-slate-600 hover:bg-slate-700"
          >
            Verify Access
          </button>
        </div>

        {licenseInfo && (
          <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900/30 rounded-lg border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-mono text-slate-500 mb-4 overflow-auto max-h-32">
              {JSON.stringify(licenseInfo, null, 2)}
            </p>
            <button
              onClick={handleMintLicense}
              disabled={loading}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700"
            >
              {loading
                ? "Minting License..."
                : `Mint License (${licenseInfo.price} ETH)`}
            </button>
            {mintTx && (
              <div className="mt-4 p-3 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 rounded text-sm font-mono break-all">
                ✅ Minted: {mintTx}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
