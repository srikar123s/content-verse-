import React, { useState } from "react";
import { FileCheck, Copy, CheckCircle } from "lucide-react";
import { useBlockchain } from "../context/BlockchainContext";


const Header: React.FC = () => {
  const { account, connectWallet } = useBlockchain();
  const [copied, setCopied] = useState(false);


  const copyToClipboard = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };



  return (
    <header className="bg-gray-900 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <FileCheck size={34} className="text-blue-500" />
          <h1 className="text-2xl font-bold text-white tracking-wide">ContentVerse</h1>
        </div>



        {/* Wallet Connection */}
        <div>
          {account ? (
            <div className="flex items-center space-x-3 bg-gray-800 text-white px-4 py-2 rounded-lg">
              <span className="font-mono text-sm">
                {account.slice(0, 6)}...{account.slice(-4)}
              </span>
              <button
                onClick={copyToClipboard}
                className="hover:text-blue-400 transition transform hover:scale-110"
              >
                {copied ? <CheckCircle size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition transform hover:scale-105"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
