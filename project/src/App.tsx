import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './components/Header';
import ConnectWallet from './components/ConnectWallet';
import ContentPage from './components/home';
import { BlockchainProvider } from './context/BlockchainContext';

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const handleWalletConnect = () => {
    setIsWalletConnected(true);
  };

  return (
    <BlockchainProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <ToastContainer position="top-right" theme="dark" />
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route 
                path="/" 
                element={isWalletConnected ? <ContentPage /> : <ConnectWallet onConnect={handleWalletConnect} />}
              />
            </Routes>
          </main>
        </div>
      </Router>
    </BlockchainProvider>
  );
}

export default App;
