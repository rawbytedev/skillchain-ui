import { ethers } from 'ethers';
import { useMemo } from 'react';
import SkillTokenABI from '../abi/SkillToken.json';
import StakingNFTABI from '../abi/StakingNFT.json';
import LicenseNFTABI from '../abi/LicenseNFT.json';
import { CONTRACT_ADDRESSES } from '../configs.ts';

export function useContract(signer: ethers.JsonRpcSigner | null) {
  const skillToken = useMemo(() => {
    if (!signer) return null;
    return new ethers.Contract(
      CONTRACT_ADDRESSES.skillToken,
      SkillTokenABI.abi,
      signer
    );
  }, [signer]);

  const stakingNFT = useMemo(() => {
    if (!signer) return null;
    return new ethers.Contract(
      CONTRACT_ADDRESSES.stakingNFT,
      StakingNFTABI.abi,
      signer
    );
  }, [signer]);

  const licenseNFT = useMemo(() => {
    if (!signer) return null;
    return new ethers.Contract(
      CONTRACT_ADDRESSES.licenseNFT,
      LicenseNFTABI.abi,
      signer
    );
  }, [signer]);

  return { skillToken, stakingNFT, licenseNFT };
}