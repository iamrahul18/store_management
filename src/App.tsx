import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import LandingPage from './components/Landing/LandingPage';
import LoginModal from './components/Auth/LoginModal';
import Header from './components/Layout/Header';
import ProductGrid from './components/Products/ProductGrid';
import CartSidebar from './components/Cart/CartSidebar';
import AdminDashboard from './components/Admin/AdminDashboard';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [showLanding, setShowLanding] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleOpenStore = () => {
    setShowLanding(false);
    if (!user) {
      setShowLoginModal(true);
    }
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
  };

  // Show landing page if user hasn't opened the store yet
  if (showLanding) {
    return <LandingPage onOpenStore={handleOpenStore} />;
  }

  // Show login modal if user is not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h2>
          <button
            onClick={() => setShowLoginModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        </div>
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={() => setShowLoginModal(false)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartClick={() => setShowCart(true)} />
      
      <main>
        {user.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <ProductGrid />
        )}
      </main>

      {user.role === 'user' && (
        <CartSidebar 
          isOpen={showCart} 
          onClose={() => setShowCart(false)} 
        />
      )}

      <LoginModal 
        isOpen={showLoginModal} 
        onClose={handleLoginSuccess} 
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;