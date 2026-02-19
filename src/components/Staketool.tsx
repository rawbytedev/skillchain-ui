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
    <div className="card animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Stake & List Tool</h3>
        <div className="px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full text-xs font-bold uppercase tracking-widest">Protocol V1</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-5">
          <div>
            <label>Tool Identity</label>
            <input
              type="text"
              placeholder="e.g. Neural Link API"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label>Functional Description</label>
            <input
              type="text"
              placeholder="What does this tool enable?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        
        <div className="space-y-5 flex flex-col justify-between">
          <div>
            <label>Staking Commitment (SKILL)</label>
            <div className="relative">
              <input
                type="text"
                placeholder="10.00"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                className="pr-20"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">SKILL</div>
            </div>
          </div>
          
          <button
            onClick={handleStake}
            disabled={loading}
            className="btn-primary w-full py-4 text-base"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Confirming Stake...
              </>
            ) : 'Activate Listing'}
          </button>
        </div>
      </div>

      {result && (
        <div className={`p-5 rounded-xl text-sm font-mono border ${result.startsWith('✅') ? 'bg-green-500/5 border-green-500/20 text-green-600 dark:text-green-400' : 'bg-red-500/5 border-red-500/20 text-red-600 dark:text-red-400'}`}>
          <div className="flex items-start gap-3">
            <span className="text-lg">{result.startsWith('✅') ? '✨' : '⚠️'}</span>
            <span className="break-all">{result}</span>
          </div>
        </div>
      )}
    </div>
  );
}
