import React, { useEffect, useState } from "react";
import { FileText, ExternalLink, Loader, Copy, Tag, Check } from "lucide-react";
import { useBlockchain } from "../context/BlockchainContext";

interface ContentItem {
  hash: string;
  title: string;
  description: string;
  category: string;
  timestamp: number;
  price?: string;
}

const ContentList: React.FC = () => {
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [filteredContents, setFilteredContents] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copied, setCopied] = useState(false);
  const { getUserContent } = useBlockchain();

  useEffect(() => {
    const fetchUserContent = async () => {
      try {
        const userContent = await getUserContent();
        setContents(userContent);
        setFilteredContents(userContent);
      } catch (error) {
        console.error("Error fetching user content:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserContent();
  }, [getUserContent]);

  const categories = ["All", ...new Set(contents.map((item) => item.category))];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setFilteredContents(category === "All" ? contents : contents.filter((item) => item.category === category));
  };

  

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Hide message after 2 seconds
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader size={40} className="text-blue-500 animate-spin mb-4" />
        <p className="text-gray-400">Loading your content...</p>
      </div>
    );
  }

  if (contents.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText size={48} className="text-gray-500 mx-auto mb-4" />
        <h3 className="text-xl font-medium mb-2 text-white">No Content Found</h3>
        <p className="text-gray-400">You haven't registered any content yet. Upload content to get started.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      {/* Floating "Copied!" Notification */}
      {copied && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300 opacity-100">
          <Check size={18} className="inline-block mr-2" /> IPFS Hash Copied!
        </div>
      )}

      <h2 className="text-2xl font-bold text-white mb-6">My Registered Content</h2>

      {/* Category Filter */}
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-lg transition-colors ${selectedCategory === category ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Filtered Content Display */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContents.map((item) => (
          <div key={item.hash} className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                {item.description && <p className="text-gray-400 mt-1">{item.description}</p>}
                <p className="text-gray-300 text-sm mt-1">
                  <strong>Category:</strong> {item.category}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Registered on {new Date(item.timestamp * 1000).toLocaleString()}
                </p>
                <p className={`text-sm mt-2 font-semibold flex items-center ${item.price ? "text-green-400" : "text-gray-400"}`}>
                  <Tag size={16} className="mr-1" />
                  {item.price ? `For Sale: ${item.price} ` : "Not for Sale"}
                </p>
              </div>
            </div>

            {/* Display Image or Link to File */}
            <div className="mt-3">
              {item.hash.match(/\.(jpeg|jpg|png|gif)$/i) ? (
                <img src={`https://ipfs.io/ipfs/${item.hash}`} alt={item.title} className="rounded-lg w-full max-w-md" />
              ) : (
                <a
                  href={`https://ipfs.io/ipfs/${item.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-500 underline mt-2"
                >
                  <ExternalLink className="mr-2" /> View File
                </a>
              )}
            </div>

            {/* IPFS Hash */}
            <div className="mt-3 pt-3 border-t border-gray-600 flex items-center justify-between">
              <p className="text-gray-400 text-sm font-mono break-all">IPFS Hash: {item.hash}</p>
              <button
                className="text-gray-400 hover:text-white transition"
                onClick={() => copyToClipboard(item.hash)}
                title="Copy IPFS Hash"
              >
                <Copy size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentList;








