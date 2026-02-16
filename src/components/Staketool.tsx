import { useState } from 'react';
import { ethers } from 'ethers';
import { useContract } from '../hooks/useContract';

interface Props {
  signer: ethers.JsonRpcSigner;
  account: string;
}

export function StakeTool({ signer }: Props) {
  const { skillToken, stakingNFT } = useContract(signer);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stakeAmount, setStakeAmount] = useState('10');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleStake = async () => {
    if (!skillToken || !stakingNFT) return;
    setLoading(true);
    try {
      const stake_addr = await stakingNFT.getAddress()
        const amount = ethers.parseEther(stakeAmount);
      // Approve
      const approveTx = await skillToken.approve(await stakingNFT.getAddress(), amount);
      await approveTx.wait();
      
      // List tool (metadata URI can be a placeholder)
      const metadataURI = `ipfs://${name.replace(/\s/g, '')}`;
      const listTx = await stakingNFT.listTool(amount, metadataURI);
      const receipt = await listTx.wait();
      const transfer = receipt.logs
      .filter((log: any) => log.address.toLowerCase() === stake_addr.toLowerCase())
      .map((log: any)=> stakingNFT.interface.parseLog(log))
      .filter((parsedLog: any) => parsedLog !==null)

      transfer.forEach((event: any) => {
        if (event.name === " ToolListed"){

        }
        
      });
      // Find token ID from event (simplified – in real app you'd parse logs)
      const tokenId = 0; // replace with actual parsing
      setResult(`✅ Tool listed with ID: ${tokenId}`);
    } catch (error: any) {
      setResult(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Stake & List a Tool</h2>
      <input
        type="text"
        placeholder="Tool Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="block w-full p-2 border mb-2"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="block w-full p-2 border mb-2"
      />
      <input
        type="text"
        placeholder="Stake Amount (SKILL)"
        value={stakeAmount}
        onChange={(e) => setStakeAmount(e.target.value)}
        className="block w-full p-2 border mb-2"
      />
      <button
        onClick={handleStake}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? 'Processing...' : 'Stake & List'}
      </button>
      {result && <pre className="mt-2 p-2 bg-gray-100">{result}</pre>}
    </div>
  );
}
