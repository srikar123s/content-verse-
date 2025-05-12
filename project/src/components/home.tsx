import { useState } from 'react';
import UploadForm from '../components/UploadForm';
import VerifyContent from '../components/VerifyContent';
import ContentList from '../components/ContentList';
import BuyContent from '../components/BuyContent'; // Import the new Buy Content page
import { ArrowLeft } from "lucide-react";

const ContentPage = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [showBuy, setShowBuy] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');

  const handleRegisterClick = () => {
    setShowRegister(true);
    setShowBuy(false);
  };

  const handleBuyClick = () => {
    setShowRegister(false);
    setShowBuy(true);
  };

  const handleTabChange = (tab: 'upload' | 'verify' | 'my-content') => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {!showRegister && !showBuy && (
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-blue-600 rounded-lg shadow-md hover:bg-blue-500" onClick={handleRegisterClick}>
            Register Content
          </button>
          <button className="px-6 py-3 bg-blue-600 rounded-lg shadow-md hover:bg-blue-500" onClick={handleBuyClick}>
            Buy Content
          </button>
        </div>
      )}

      {showRegister && (
        <div className="mt-8">
          <div className="mt-8">
            <div className="flex justify-center mb-8">
              <button
                type="button"
                className="absolute left-6 top-[100px] px-6 py-3 text-lg font-medium text-white transition-colors"
                onClick={() => {
                  setShowRegister(false);
                  setShowBuy(false);
                }}
              >
                <ArrowLeft className="w-8 h-10" />
              </button>
              <div className="inline-flex rounded-lg shadow-md overflow-hidden" role="group">
                {(['upload', 'verify', 'my-content'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`px-6 py-3 text-lg font-medium transition-colors ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                    onClick={() => handleTabChange(tab)}
                  >
                    {tab === 'upload' ? 'Upload Content' : tab === 'verify' ? 'Verify Ownership' : 'My Content'}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg shadow-xl p-8 max-w-4xl mx-auto">
              {activeTab === 'upload' && <UploadForm />}
              {activeTab === 'verify' && <VerifyContent />}
              {activeTab === 'my-content' && <ContentList />}
            </div>
          </div>
        </div>
      )}

      {showBuy && <BuyContent goBack={() => setShowBuy(false)} />}

    </div>
  );
};

export default ContentPage;
