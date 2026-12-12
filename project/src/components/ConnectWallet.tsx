import React from 'react';
import { Wallet, Shield, FileCheck } from 'lucide-react';
import { useBlockchain } from '../context/BlockchainContext';

interface ConnectWalletProps {
  onConnect: () => void;
}

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onConnect }) => {
  const { connectWallet } = useBlockchain();

  const handleConnect = async () => {
    try {
      const connected = await connectWallet();
      if (connected) {
        onConnect();
      }
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-800 rounded-lg shadow-xl p-8 text-center">
      <h2 className="text-3xl font-bold mb-6">Welcome to BlockVerify</h2>
      <p className="text-gray-300 mb-8">
        Secure your digital content ownership on the blockchain
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-gray-700 p-6 rounded-lg">
          <div className="flex justify-center mb-4">
            <FileCheck size={40} className="text-blue-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Verify Ownership</h3>
          <p className="text-gray-400 text-sm">
            Prove you own your digital content with blockchain verification
          </p>
        </div>
        
        <div className="bg-gray-700 p-6 rounded-lg">
          <div className="flex justify-center mb-4">
            <Shield size={40} className="text-blue-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Secure Storage</h3>
          <p className="text-gray-400 text-sm">
            Your content is securely stored using IPFS decentralized storage
          </p>
        </div>
        
        <div className="bg-gray-700 p-6 rounded-lg">
          <div className="flex justify-center mb-4">
            <Wallet size={40} className="text-blue-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Blockchain Powered</h3>
          <p className="text-gray-400 text-sm">
            Ethereum blockchain ensures transparent and immutable records
          </p>
        </div>
      </div>

      <button
        onClick={handleConnect}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center mx-auto transition duration-300"
      >
        <Wallet className="mr-2" size={20} />
        Connect Wallet to Continue
      </button>
    </div>
  );
};

export default ConnectWallet;