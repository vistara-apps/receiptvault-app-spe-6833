import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { 
  Camera, 
  Search, 
  Archive, 
  Shield, 
  Clock, 
  AlertTriangle,
  Bell,
  Plus,
  Filter,
  Star,
  Share2
} from 'lucide-react';
import { format, isAfter, differenceInDays } from 'date-fns';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { CameraCapture } from './components/CameraCapture';
import { ReceiptCard } from './components/ReceiptCard';
import { SearchBar } from './components/SearchBar';
import { WarrantyBadge } from './components/WarrantyBadge';
import { NotificationToast } from './components/NotificationToast';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockReceipts } from './data/mockData';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('dashboard');
  const [receipts, setReceipts] = useState(mockReceipts);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [userTier, setUserTier] = useState('free');
  const [receiptCount, setReceiptCount] = useState(5);
  const { createSession } = usePaymentContext();

  useEffect(() => {
    // Simulate warranty alert notification
    const timer = setTimeout(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const filteredReceipts = receipts.filter(receipt =>
    receipt.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    receipt.storeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const expiringReceipts = receipts.filter(receipt => {
    const daysToExpiry = differenceInDays(new Date(receipt.warrantyExpiryDate), new Date());
    return daysToExpiry <= 30 && daysToExpiry > 0;
  });

  const handleCapture = async () => {
    if (userTier === 'free' && receiptCount >= 10) {
      // Show upgrade prompt
      try {
        await createSession();
        setUserTier('premium');
        setIsCapturing(true);
        // Simulate OCR processing
        setTimeout(() => {
          setIsCapturing(false);
          setCurrentView('dashboard');
        }, 3000);
      } catch (error) {
        console.error('Payment failed:', error);
      }
    } else {
      setIsCapturing(true);
      // Simulate OCR processing
      setTimeout(() => {
        setIsCapturing(false);
        setReceiptCount(prev => prev + 1);
        setCurrentView('dashboard');
      }, 3000);
    }
  };

  const getWarrantyStatus = (expiryDate) => {
    const daysToExpiry = differenceInDays(new Date(expiryDate), new Date());
    if (daysToExpiry < 0) return 'expired';
    if (daysToExpiry <= 30) return 'expiring-soon';
    return 'active';
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-8">
            <Archive className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">ReceiptVault</h1>
            <p className="text-text-muted">Snap. Store. Never lose a warranty again.</p>
          </div>
          <ConnectButton />
        </div>
      </div>
    );
  }

  if (isCapturing) {
    return <CameraCapture onComplete={() => setIsCapturing(false)} />;
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Notification Toast */}
      {showNotification && (
        <NotificationToast 
          type="warranty-alert"
          content="⚠️ Your MacBook Pro warranty expires in 30 days. Tap to file claim."
          onDismiss={() => setShowNotification(false)}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Archive className="w-8 h-8 text-primary" />
              <h1 className="text-xl font-bold">ReceiptVault</h1>
            </div>
            <div className="flex items-center space-x-4">
              {expiringReceipts.length > 0 && (
                <div className="relative">
                  <Bell className="w-5 h-5 text-warning" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-medium">{expiringReceipts.length}</span>
                  </div>
                </div>
              )}
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {currentView === 'dashboard' && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="receipt-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-muted text-sm">Total Receipts</p>
                    <p className="text-2xl font-bold">{receipts.length}</p>
                  </div>
                  <Archive className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="receipt-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-muted text-sm">Active Warranties</p>
                    <p className="text-2xl font-bold text-success">
                      {receipts.filter(r => getWarrantyStatus(r.warrantyExpiryDate) === 'active').length}
                    </p>
                  </div>
                  <Shield className="w-8 h-8 text-success" />
                </div>
              </div>
              <div className="receipt-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-muted text-sm">Expiring Soon</p>
                    <p className="text-2xl font-bold text-warning">{expiringReceipts.length}</p>
                  </div>
                  <Clock className="w-8 h-8 text-warning" />
                </div>
              </div>
            </div>

            {/* Tier Status */}
            {userTier === 'free' && (
              <div className="receipt-card p-4 mb-6 border-warning/20 bg-warning/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-warning" />
                    <div>
                      <p className="font-medium">Free Tier</p>
                      <p className="text-sm text-text-muted">{receiptCount}/10 receipts used this month</p>
                    </div>
                  </div>
                  <button 
                    onClick={createSession}
                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Upgrade
                  </button>
                </div>
              </div>
            )}

            {/* Search and Capture */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1">
                <SearchBar 
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search receipts by product, store, or date..."
                />
              </div>
              <button
                onClick={handleCapture}
                className="camera-capture text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 min-w-fit"
              >
                <Camera className="w-5 h-5" />
                <span>Capture Receipt</span>
              </button>
            </div>

            {/* Expiring Warranties Alert */}
            {expiringReceipts.length > 0 && (
              <div className="receipt-card p-6 mb-8 border-warning/20 bg-warning/5">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-warning mb-2">Warranties Expiring Soon</h3>
                    <div className="space-y-2">
                      {expiringReceipts.slice(0, 3).map(receipt => (
                        <div key={receipt.id} className="flex items-center justify-between">
                          <span className="text-sm">{receipt.productName}</span>
                          <span className="text-xs text-text-muted">
                            {differenceInDays(new Date(receipt.warrantyExpiryDate), new Date())} days left
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Receipts Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Recent Receipts</h2>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-text-muted" />
                  <span className="text-sm text-text-muted">
                    {filteredReceipts.length} results
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredReceipts.map(receipt => (
                  <ReceiptCard 
                    key={receipt.id}
                    receipt={receipt}
                    warrantyStatus={getWarrantyStatus(receipt.warrantyExpiryDate)}
                    onShare={() => {/* Handle share */}}
                    onDelete={() => {/* Handle delete */}}
                  />
                ))}
              </div>

              {filteredReceipts.length === 0 && (
                <div className="text-center py-12">
                  <Archive className="w-16 h-16 text-text-muted mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No receipts found</h3>
                  <p className="text-text-muted mb-6">
                    {searchQuery ? 'Try adjusting your search terms' : 'Start by capturing your first receipt'}
                  </p>
                  <button
                    onClick={handleCapture}
                    className="camera-capture text-white px-6 py-3 rounded-lg font-medium inline-flex items-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Capture First Receipt</span>
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;