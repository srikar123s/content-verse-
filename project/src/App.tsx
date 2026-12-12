import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './components/Header';
import ConnectWallet from './components/ConnectWallet';
import ContentPage from './components/home';
import { BlockchainProvider, useBlockchain } from './context/BlockchainContext';

function AppContent() {
  const { account } = useBlockchain();
  
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <ToastContainer position="top-right" theme="dark" />
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route
              path="/"
              element={account ? <ContentPage /> : <ConnectWallet onConnect={() => undefined} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <BlockchainProvider>
      <AppContent />
    </BlockchainProvider>
  );
}

export default App;
