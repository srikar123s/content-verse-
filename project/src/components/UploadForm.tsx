import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Loader, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";
import { useBlockchain } from "../context/BlockchainContext";

const UploadForm: React.FC = () => {
  const [category, setCategory] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isForSale, setIsForSale] = useState(false);
  const [price, setPrice] = useState("");
  const { uploadToIPFS, registerContent } = useBlockchain();

  const fileTypes: { [key: string]: string[] } = {
    Images: ["image/png", "image/jpeg", "image/jpg", "image/gif"],
    Music: ["audio/mpeg", "audio/wav", "audio/ogg"],
    Videos: ["video/mp4", "video/mkv", "video/webm"],
    Others: [],
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const selectedFile = acceptedFiles[0];

        if (category !== "Others" && !fileTypes[category]?.includes(selectedFile.type)) {
          toast.error(`Invalid file type for ${category}.`);
          return;
        }

        setFile(selectedFile);
      }
    },
    [category]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: category && category !== "Others" ? fileTypes[category].reduce((acc, type) => ({ ...acc, [type]: [] }), {}) : undefined,
    maxSize: 100 * 1024 * 1024,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!category) {
      toast.error("Please select a content category.");
      return;
    }
    if (!file) {
      toast.error("Please select a file to upload.");
      return;
    }
    if (!title.trim()) {
      toast.error("Please enter a title for your content.");
      return;
    }
    if (isForSale && (!price || isNaN(parseFloat(price)) || parseFloat(price) <= 0)) {
      toast.error("Please enter a valid price in ETH.");
      return;
    }

    try {
      setIsUploading(true);

      const ipfsHash = await uploadToIPFS(file);

      if (!ipfsHash) throw new Error("Failed to upload to IPFS.");

      await registerContent(ipfsHash, title, description, category, isForSale ? price : "0");

      //toast.success("Content successfully registered on the blockchain!");

      setCategory("");
      setFile(null);
      setTitle("");
      setDescription("");
    } catch (error) {
      toast.error("Failed to register content. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-6">Upload Content</h2>

      <form onSubmit={handleSubmit}>
        {/* Category Selection */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Select Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
            disabled={isUploading}
          >
            <option value="">Select Category</option>
            <option value="Images">Images</option>
            <option value="Music">Music</option>
            <option value="Videos">Videos</option>
            <option value="Others">Others</option>
          </select>
        </div>

        {/* Content Title */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Content Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
            placeholder="Enter a title for your content"
            disabled={isUploading}
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Description (Optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
            placeholder="Describe your content"
            rows={3}
            disabled={isUploading}
          />
        </div>

        {/* File Upload */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Upload File</label>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
              isDragActive ? "border-blue-500 bg-blue-500 bg-opacity-10" : "border-gray-600 hover:border-blue-400"
            }`}
          >
            <input {...getInputProps()} disabled={isUploading || !category} />

            <div className="flex flex-col items-center">
              <Upload size={48} className="text-gray-400 mb-4" />

              {file ? (
                <div className="text-center">
                  <p className="text-blue-400 font-medium">{file.name}</p>
                  <p className="text-gray-400 text-sm mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              ) : (
                <div>
                  <p className="text-gray-300">
                    {isDragActive ? "Drop the file here" : "Drag & drop a file here, or click to select"}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">Max size: 100MB</p>
                </div>
              )}
            </div>
          </div>
        </div>

         {/* Price Setting */}
         <div className="mb-6">
          <label className="flex items-center text-gray-300">
            <input type="checkbox" checked={isForSale} onChange={() => setIsForSale(!isForSale)}
              className="mr-2" disabled={isUploading} />
            Sell this content for ETH
          </label>
          {isForSale && (
            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)}
              className="w-full mt-2 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="Enter price in ETH" disabled={isUploading} />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isUploading}
          className={`w-full py-3 px-4 rounded-lg font-medium flex justify-center items-center transition ${
            isUploading ? "bg-gray-600 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isUploading ? (
            <span className="flex items-center">
              <Loader size={20} className="animate-spin mr-2" />
              Registering on Blockchain...
            </span>
          ) : (
            <span className="flex items-center">
              <CheckCircle size={20} className="mr-2" />
              Register Content Ownership
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
