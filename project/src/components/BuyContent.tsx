import React, { useEffect, useState, useMemo } from "react";
import { FileText, ExternalLink, Loader, Copy, Tag, Check, ArrowLeft } from "lucide-react";
import { useBlockchain } from "../context/BlockchainContext";
//import { ethers } from "ethers";

interface ContentItem {
  hash: string;
  title: string;
  description: string;
  category: string;
  timestamp: number;
  price?: string | number;
  owner: string; // Added owner property
}


const BuyContent: React.FC<{ goBack: () => void }> = ({ goBack }) => {
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [filteredContents, setFilteredContents] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [imageHashes, setImageHashes] = useState<Record<string, boolean>>({});

  const { getAvailableContentForSale } = useBlockchain();

  useEffect(() => {
    const fetchAvailableContent = async () => {
      try {
        const forSaleContent = await getAvailableContentForSale();
        console.log("Fetched Content:", forSaleContent);

        if (!forSaleContent || forSaleContent.length === 0) {
          console.warn("No available content found.");
          setContents([]);
          return;
        }

        setContents(forSaleContent);
        setFilteredContents(forSaleContent);
      } catch (error) {
        console.error("Error fetching available content:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAvailableContent();
  }, []);

  const { buyContent } = useBlockchain(); // Ensure this function is in your BlockchainContext
  

  const handleBuyContent = async (item: ContentItem) => {
    try {
      if (!item.price) {
        alert("Price is not defined for this content!");
        return;
      }
  
      const { ethereum } = window;
      if (!ethereum) {
        alert("MetaMask not detected");
        return;
      }
  
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      const buyerAddress = accounts[0];
      
  
      if (buyerAddress === item.owner) {
        alert("You cannot buy your own content!");
        return;
      }
  
      let priceInEth: string; // Explicitly use string type for Ether

      if (typeof item.price === "string") {
        let cleanPrice = item.price.replace(" ETH", "").trim(); // Remove "ETH" if present
        console.log("Cleaned price string:", cleanPrice);
        priceInEth = cleanPrice; // Directly use the cleaned price in ETH
      } else {
        priceInEth = item.price.toString(); // Convert to string if it's a number
      }
      
      console.log("Price in ETH:", priceInEth);

      
      
      await buyContent(item.hash, priceInEth); // Now passing a string
  
      //alert("Purchase successful!");
    } catch (error) {
      console.error("Error buying content:", error);
      alert("Transaction failed.");
    }
  };
  


  // Optimized category list using useMemo
  const categories = useMemo(() => ["All", ...new Set(contents.map((item) => item.category))], [contents]);

  // File type detection for IPFS images
  useEffect(() => {
    const checkImageFiles = async (contentList: ContentItem[]) => {
      const hashCheck: Record<string, boolean> = {};
      await Promise.all(
        contentList.map(async (item) => {
          try {
            const response = await fetch(`https://ipfs.io/ipfs/${item.hash}`, { method: "HEAD" });
            const contentType = response.headers.get("Content-Type");
            hashCheck[item.hash] = contentType?.startsWith("image") || false;
          } catch {
            hashCheck[item.hash] = false;
          }
        })
      );
      setImageHashes(hashCheck);
    };

    if (contents.length > 0) {
      checkImageFiles(contents);
    }
  }, [contents]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setFilteredContents(category === "All" ? contents : contents.filter((item) => item.category === category));
  };

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <button onClick={goBack} className="flex items-center mb-4 text-blue-500 hover:text-blue-400 transition">
          <ArrowLeft className="mr-2" /> Back
        </button>
        <Loader size={40} className="text-blue-500 animate-spin mb-4" />
        <p className="text-gray-400">Loading available content...</p>
      </div>
    );
  }

  if (contents.length === 0) {
    return (
      <div className="text-center py-12">
        <button onClick={goBack} className="flex items-center mb-4 text-blue-500 hover:text-blue-400 transition">
          <ArrowLeft className="mr-2" /> Back
        </button>
        <FileText size={48} className="text-gray-500 mx-auto mb-4" />
        <h3 className="text-xl font-medium mb-2 text-white">No Content Available</h3>
        <p className="text-gray-400">There is no content available for purchase at the moment.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <button onClick={goBack} className="flex items-center mb-4 text-blue-500 hover:text-blue-400 transition">
        <ArrowLeft className="mr-2" /> Back
      </button>

      {copiedHash && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300 opacity-100">
          <Check size={18} className="inline-block mr-2" /> IPFS Hash Copied!
        </div>
      )}

      <h2 className="text-2xl font-bold text-white mb-6">Available Content for Purchase</h2>

      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-lg transition-colors ${selectedCategory === category ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContents.map((item) => (
          <div key={item.hash} className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition">
            <div>
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              {item.description && <p className="text-gray-400 mt-1">{item.description}</p>}
              <p className="text-gray-300 text-sm mt-1"><strong>Category:</strong> {item.category}</p>
              <p className="text-gray-500 text-sm mt-2">Registered on {new Date(item.timestamp * 1000).toLocaleString()}</p>
              <p className="text-green-400 text-sm mt-2 font-semibold flex items-center">
                <Tag size={16} className="mr-1" /> For Sale: {item.price}
              </p>
              <p className="text-blue-400 text-sm mt-2">
                <strong>Owner:</strong> {item.owner}
              </p>
            </div>


            <div className="mt-3">
              {imageHashes[item.hash] ? (
                <img src={`https://ipfs.io/ipfs/${item.hash}`} alt={item.title} className="rounded-lg w-full max-w-md" />
              ) : (
                <a href={`https://ipfs.io/ipfs/${item.hash}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-500 underline mt-2">
                  <ExternalLink className="mr-2" /> View File
                </a>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-gray-600 flex items-center justify-between">
              <p className="text-gray-400 text-sm font-mono break-all">IPFS Hash: {item.hash}</p>
              <button className="text-gray-400 hover:text-white transition" onClick={() => copyToClipboard(item.hash)}>
                {copiedHash === item.hash ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>

            <button
              onClick={() => handleBuyContent(item)}
              className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition font-semibold"
            >
              Buy Now
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyContent;
