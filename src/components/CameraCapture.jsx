import React, { useState } from 'react';
import { Camera, Loader, CheckCircle } from 'lucide-react';

export function CameraCapture({ onComplete }) {
  const [stage, setStage] = useState('capture'); // capture -> processing -> complete

  React.useEffect(() => {
    if (stage === 'capture') {
      // Simulate camera capture
      const timer = setTimeout(() => {
        setStage('processing');
      }, 1000);
      return () => clearTimeout(timer);
    } else if (stage === 'processing') {
      // Simulate OCR processing
      const timer = setTimeout(() => {
        setStage('complete');
      }, 2000);
      return () => clearTimeout(timer);
    } else if (stage === 'complete') {
      // Auto-complete after showing success
      const timer = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [stage, onComplete]);

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full mx-auto text-center">
        {stage === 'capture' && (
          <>
            <div className="camera-capture w-32 h-32 rounded-full mx-auto mb-8 flex items-center justify-center">
              <Camera className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Position your receipt</h2>
            <p className="text-text-muted mb-8">
              Make sure the receipt is flat and well-lit for best results
            </p>
            <div className="animate-pulse">
              <div className="h-2 bg-primary rounded-full"></div>
            </div>
          </>
        )}

        {stage === 'processing' && (
          <>
            <div className="w-32 h-32 rounded-full mx-auto mb-8 bg-surface border border-border flex items-center justify-center">
              <Loader className="w-16 h-16 text-primary animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Processing receipt...</h2>
            <p className="text-text-muted mb-8">
              Extracting product details, price, and warranty information
            </p>
            <div className="bg-surface rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm">Text recognition complete</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm">Extracting product details...</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-border rounded-full"></div>
                <span className="text-sm text-text-muted">Calculating warranty period</span>
              </div>
            </div>
          </>
        )}

        {stage === 'complete' && (
          <>
            <div className="w-32 h-32 rounded-full mx-auto mb-8 bg-success/10 border border-success/20 flex items-center justify-center">
              <CheckCircle className="w-16 h-16 text-success" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Receipt saved!</h2>
            <p className="text-text-muted mb-8">
              We found: MacBook Pro 16" with 12-month warranty
            </p>
            <div className="bg-surface rounded-lg p-4 text-left space-y-2">
              <div className="flex justify-between">
                <span className="text-text-muted">Product:</span>
                <span>MacBook Pro 16"</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Store:</span>
                <span>Apple Store</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Price:</span>
                <span>$2,499.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Warranty expires:</span>
                <span className="text-success">Dec 15, 2025</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}