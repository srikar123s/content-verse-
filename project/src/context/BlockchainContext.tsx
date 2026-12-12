import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ethers, formatEther } from 'ethers';
import { toast } from 'react-toastify';
import axios from 'axios';
//import { keccak256 } from "ethers";

// Ethereum interface
interface MetaMaskEthereumProvider {
  isMetaMask?: boolean;
  request: (request: { method: string; params?: any[] }) => Promise<any>;
  on?: (event: string, callback: (...args: any[]) => void) => void;
}



// ABI for the ContentOwnership smart contract
const CONTRACT_ABI = [
  "function registerContent(string memory contentHash, string memory title, string memory description, string memory category, uint256 price) public",
  "function getContentInfo(string memory contentHash) public view returns (address owner, string memory title, string memory description, string memory category, uint256 timestamp, uint256 price)",
  "function getContentsByOwner(address owner) public view returns (string[] memory)",
  "function getAllContentsForSale() public view returns (string[] memory)", 
  "function getAvailableContentForSale() public view returns (string[] memory hashes, string[] memory titles, string[] memory descriptions, string[] memory categories, uint256[] memory timestamps, uint256[] memory prices)",
  "function listContentForSale(string memory contentHash, uint256 price) public", // ✅ Added function
  "function buyContent(string memory contentHash) public payable",
  "event ContentTransferred(uint256 contentId, address indexed from, address indexed to)" // ✅ Added event
];




// Replace with actual deployed contract address
const CONTRACT_ADDRESS = "0xd3Ce8E9251A9D0DE46aFbACFAB26a5e39Cf65592"; 

// Pinata API Credentials
const PINATA_API_KEY = "622adba950c6ab175841";
const PINATA_SECRET_KEY = "89fa1c0aae924368140e48f4888466b1d73efc13732df21d722440b59b9ccaa0";

interface BlockchainContextType {
  account: string | null;
  connectWallet: () => Promise<boolean>;
  uploadToIPFS: (file: File) => Promise<string>;
  registerContent: (hash: string, title: string, description: string, category: string, price: string) => Promise<void>;
  verifyContent: (hash: string) => Promise<any>;
  getUserContent: () => Promise<any[]>;
  getAvailableContentForSale: () => Promise<any[]>;
  buyContent: (contentHash: string, priceInWei: string) => Promise<void>;
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined);




export const BlockchainProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  // Connect to MetaMask wallet
  const connectWallet = useCallback(async (): Promise<boolean> => {
    const { ethereum } = window as unknown as { ethereum?: MetaMaskEthereumProvider };

    if (!ethereum || !ethereum.request) {
      toast.error('MetaMask is not installed. Please install MetaMask.');
      return false;
    }

    try {
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new ethers.BrowserProvider(ethereum);
      const signer = await provider.getSigner();
      const contentContract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setAccount(accounts[0]);
      setContract(contentContract);

      ethereum.on?.('accountsChanged', (newAccounts: string[]) => {
        const nextAccount = newAccounts[0] || null;
        setAccount(nextAccount);
        if (!nextAccount) {
          setContract(null);
        }
      });
      return true;
    } catch (error) {
      console.error('Error connecting to MetaMask:', error);
      toast.error('Failed to connect to MetaMask.');
      return false;
    }
  }, []);


  // Upload file to Pinata IPFS
  const uploadToIPFS = useCallback(async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "pinata_api_key": PINATA_API_KEY,
          "pinata_secret_api_key": PINATA_SECRET_KEY
        },
      });

      const ipfsHash = response.data.IpfsHash;
      return ipfsHash;
    } catch (error) {
      console.error("Error uploading file to IPFS:", error);
      toast.error("Failed to upload file.");
      throw error;
    }
  }, []);
  
 
  // Register content on the blockchain
  const registerContent = useCallback(async (hash: string, title: string, description: string, category: string, price: string): Promise<void> => {
    if (!contract || !account) {
      toast.error("Wallet not connected. Please connect your wallet first.");
      throw new Error("Wallet not connected");
    }
  
    try {
      const priceInWei = ethers.parseEther(price.toString()); // Convert price to Wei
      const tx = await contract.registerContent(hash, title, description, category, priceInWei);
      await tx.wait();
      toast.success("Content registered successfully!");
    } catch (error) {
      console.error("Error registering content:", error);
      toast.error("Failed to register content.");
    }
  }, [contract, account]);
 

  // Verify content ownership
const verifyContent = useCallback(async (hash : string) => {
  if (!contract) {
    toast.error("Smart contract not initialized.");
    throw new Error("Smart contract not initialized");
  }

  try {
    const info = await contract.getContentInfo(hash);
    if (info.owner === "0x0000000000000000000000000000000000000000") {
      return null;
    }

    return {
      owner: info.owner,
      title: info.title,
      description: info.description,
      category: info.category,
      timestamp: Number(info.timestamp),
      price: formatEther(info.price), // Convert from Wei to Ether
      ipfsHash: hash
    };
  } catch (error) {
    console.error("Error verifying content:", error);
    toast.error("Failed to verify content.");
    return null;
  }
}, [contract]);


  // Get user's registered content
  const getUserContent = useCallback(async () => {
    if (!contract || !account) {
      toast.error("Wallet not connected.");
      throw new Error("Wallet not connected");
    }
  
    try {
      console.log("Fetching content for:", account);
      const contentHashes = await contract.getContentsByOwner(account);
  
      if (!contentHashes || contentHashes.length === 0) {
        toast.info("No content found for this account.");
        return [];
      }
  
      const contentDetails = await Promise.all(
        contentHashes.map(async (hash : string) => {
          const info = await contract.getContentInfo(hash);
  
          // Fetch file type from IPFS metadata
          const fileUrl = `https://ipfs.io/ipfs/${hash}`;
          const response = await fetch(fileUrl, { method: "HEAD" });
          const contentType = response.headers.get("Content-Type") || "";
  
          return {
            hash,
            title: info.title,
            description: info.description,
            category: info.category,
            timestamp: Number(info.timestamp),
            price: Number(info.price) === 0 ? "Not for Sale" : `${formatEther(info.price)} ETH`, // Convert from Wei to Ether
            fileType: contentType, // Store file type
          };
        })
      );
  
      return contentDetails;
    } catch (error) {
      console.error("Error getting user content:", error);
      toast.error("Failed to retrieve content.");
      throw error;
    }
  }, [contract, account]);

  // Fetch all available content for sale
  const getAvailableContentForSale = useCallback(async () => {
    if (!contract) {
      toast.error("Contract not initialized.");
      return [];
    }
  
    try {
      console.log("Fetching all available content...");
  
      // 🔥 Get list of content hashes that are for sale
      const contentHashes = await contract.getAllContentsForSale();
  
      if (!contentHashes || contentHashes.length === 0) {
        toast.info("No content available for sale.");
        return [];
      }
  
      const contentDetails = await Promise.all(
        contentHashes.map(async (hash: string) => {
          try {
            const info = await contract.getContentInfo(hash);
  
            const fileUrl = `https://ipfs.io/ipfs/${hash}`;
            const response = await fetch(fileUrl, { method: "HEAD" });
            const contentType = response.headers.get("Content-Type") || "";
  
            const priceInEther = Number(info.price) > 0 ? `${formatEther(info.price)} ETH` : null;
  
            if (!priceInEther) return null; // Only include content that is for sale
  
            return {
              hash,
              title: info.title,
              description: info.description,
              category: info.category,
              timestamp: Number(info.timestamp),
              price: priceInEther,
              fileType: contentType, 
              owner: info.owner // ✅ Include owner to check different accounts
            };
          } catch (innerError) {
            console.error("Error fetching content details:", innerError);
            return null;
          }
        })
      );
  
      return contentDetails.filter((item) => item !== null);
    } catch (error) {
      console.error("Error getting available content:", error);
      toast.error("Failed to retrieve content.");
      return [];
    }
  }, [contract]);
  
  const buyContent = async (contentHash: string, priceInWei: string) => {
    if (!contract || !account) {
      toast.error("Wallet not connected.");
      return;
    }
    try {
      const price = ethers.parseEther(priceInWei); // Ensure price is in Wei format
      const tx = await contract.buyContent(contentHash, { value: price });
      await tx.wait();
      toast.success("Content purchased successfully!");
    } catch (error) {
      console.error("Error purchasing content:", error);
      toast.error("Transaction failed.");
    }
  };
  

  
  
  
  // ✅ Include `verifyContent` and `getUserContent` in value
  const value = {
    account,
    contract,
    connectWallet,
    uploadToIPFS,
    registerContent,
    verifyContent,
    getAvailableContentForSale,
    getUserContent,
    buyContent
  };

  return (
    <BlockchainContext.Provider value={value}>
      {children}
    </BlockchainContext.Provider>
  );
};

export const useBlockchain = () => {
  const context = useContext(BlockchainContext);
  if (!context) {
    throw new Error('useBlockchain must be used within a BlockchainProvider');
  }
  return context;
};
