import { useState } from "react";
import { ethers } from "ethers";
import { useContract } from "../hooks/useContract";
import { Log } from "ethers";

interface Props {
  signer: ethers.JsonRpcSigner;
  account: string;
}

export function StakeTool({ signer }: Props) {
  const { skillToken, stakingNFT } = useContract(signer);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stakeAmount, setStakeAmount] = useState("10");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleStake = async () => {
    if (!skillToken || !stakingNFT) return;
    setLoading(true);
    try {
      const amount = ethers.parseEther(stakeAmount);
      // Approve
      const approveTx = await skillToken.approve(
        await stakingNFT.getAddress(),
        amount,
      );
      await approveTx.wait();

      // List tool (metadata URI can be a placeholder)
      const metadataURI = `ipfs://${name.replace(/\s/g, "")}`;
      const listTx = await stakingNFT.listTool(amount, metadataURI);
      const receipt = await listTx.wait();
      const toolListedSignature = ethers.id(
        "ToolListed(uint256,address,uint256,string)",
      );
      const log = receipt.logs.find(
        (l: Log) => l.topics[0] === toolListedSignature,
      );
      if (!log) {
        throw new Error("ToolListed event not found");
      }
      const parsedLog = stakingNFT.interface.parseLog(log);
      if (!parsedLog) {
        throw new Error("Failed to parse log");
      }
      const tokenId = parsedLog.args[0].toString();

      setResult(`✅ Tool listed with ID: ${tokenId}`);
    } catch (error: any) {
      setResult(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">
        Stake & List a Tool
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">
            Tool Name
          </label>
          <input
            type="text"
            placeholder="e.g. Data Analyzer Pro"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">
            Description
          </label>
          <input
            type="text"
            placeholder="Briefly describe what this tool does"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">
            Stake Amount (SKILL)
          </label>
          <input
            type="text"
            placeholder="10"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
          />
        </div>
        <button
          onClick={handleStake}
          disabled={loading}
          className="w-full py-3"
        >
          {loading ? "Processing Transaction..." : "Stake & List Tool"}
        </button>
      </div>
      {result && (
        <div
          className={`mt-6 p-4 rounded-lg text-sm font-mono ${result.startsWith("✅") ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"}`}
        >
          {result}
        </div>
      )}
    </div>
  );
}
