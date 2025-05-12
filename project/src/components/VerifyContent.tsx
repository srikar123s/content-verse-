import React, { useState } from 'react';
//import { Search, User, Calendar, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import { useBlockchain } from '../context/BlockchainContext';

const VerifyContent: React.FC = () => {
  const [contentHash, setContentHash] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [contentInfo, setContentInfo] = useState<any>(null);
  const { verifyContent } = useBlockchain();

  const renderFilePreview = (hash: string) => {
    const fileUrl = `https://ipfs.io/ipfs/${hash}`;
        const extension = hash.split('.').pop()?.toLowerCase();
  
        if (["png", "jpg", "jpeg", "gif", "webp"].includes(extension || "")) {
      return <img src={fileUrl} alt="Uploaded Content" className="mt-2 rounded-lg w-64 h-auto" />;
    }
        if (["mp4", "webm", "ogg"].includes(extension || "")) {
      return <video controls className="mt-2 rounded-lg w-64"><source src={fileUrl} type={`video/${extension}`} /></video>;
    }
        if (["mp3", "wav", "ogg"].includes(extension || "")) {
      return <audio controls className="mt-2"><source src={fileUrl} type={`audio/${extension}`} /></audio>;
    }
        if (["pdf"].includes(extension || "")) {
      return <iframe src={fileUrl} className="mt-2 w-full h-64" title="PDF Document"></iframe>;
    }
        return (
        <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="mt-2 text-blue-400 underline">
          Open File
        </a>
        );
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!contentHash.trim()) {
      toast.error('Please enter a content hash to verify');
      return;
    }

    try {
      setIsVerifying(true);
      const info = await verifyContent(contentHash);

      if (info && info.owner !== '0x0000000000000000000000000000000000000000') {
        setContentInfo(info);
      } else {
        toast.error('Content not found or not registered');
        setContentInfo(null);
      }
    } catch (error) {
      toast.error('Failed to verify content. Please try again.');
      setContentInfo(null);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center text-white-800">
  Verify Content Ownership
</h2>
<form onSubmit={handleVerify} className="mb-8 flex flex-col items-center space-y-4">
  <input
    type="text"
    value={contentHash}
    onChange={(e) => setContentHash(e.target.value)}
    placeholder="Enter IPFS content hash"
    className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-800 text-white placeholder-gray-400"
  />
  <button
    type="submit"
    disabled={isVerifying}
    className={`px-6 py-2 rounded-lg text-white ${
      isVerifying ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
    }`}
  >
    {isVerifying ? "Verifying..." : "Verify"}
  </button>
</form>

      {contentInfo && (
        <div className="mt-6 p-4 bg-gray-700 rounded-lg">
          <p className="text-white"><strong>Owner:</strong> {contentInfo.owner}</p>
          <p className="text-white"><strong>Title:</strong> {contentInfo.title}</p>
          <p className="text-gray-300"><strong>Description:</strong> {contentInfo.description}</p>
          <p className="text-gray-300"><strong>Category:</strong> {contentInfo.category}</p>
          <p className="text-gray-400"><strong>Registered on:</strong> {new Date(contentInfo.timestamp * 1000).toLocaleString()}</p>

          {contentInfo.ipfsHash && (
            <div className="mt-4">
              <p className="text-white"><strong>Uploaded Content:</strong></p>
              {renderFilePreview(contentInfo.ipfsHash)}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default VerifyContent;
