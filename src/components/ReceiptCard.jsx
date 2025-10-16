import React, { useState } from 'react';
import { clsx } from 'clsx';
import { 
  Calendar, 
  DollarSign, 
  Store, 
  Shield, 
  Share2, 
  MoreHorizontal,
  Trash2,
  Edit3,
  ExternalLink
} from 'lucide-react';
import { format } from 'date-fns';
import { WarrantyBadge } from './WarrantyBadge';

export function ReceiptCard({ receipt, warrantyStatus, onShare, onDelete, variant = 'compact' }) {
  const [showMenu, setShowMenu] = useState(false);
  const [expanded, setExpanded] = useState(variant === 'expanded');

  return (
    <div className={clsx(
      'receipt-card p-4 relative group cursor-pointer',
      warrantyStatus === 'expiring-soon' && 'border-warning/20 bg-warning/5',
      warrantyStatus === 'expired' && 'border-danger/20 bg-danger/5'
    )}
    onClick={() => setExpanded(!expanded)}
    >
      {/* Quick Actions Menu */}
      {showMenu && (
        <div className="absolute top-2 right-2 bg-surface border border-border rounded-lg shadow-lg z-10 overflow-hidden">
          <button 
            className="flex items-center space-x-2 px-3 py-2 text-sm hover:bg-bg w-full text-left"
            onClick={(e) => {
              e.stopPropagation();
              onShare();
              setShowMenu(false);
            }}
          >
            <Share2 className="w-4 h-4" />
            <span>Share to Cast</span>
          </button>
          <button 
            className="flex items-center space-x-2 px-3 py-2 text-sm hover:bg-bg w-full text-left"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(false);
            }}
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Details</span>
          </button>
          <button 
            className="flex items-center space-x-2 px-3 py-2 text-sm hover:bg-bg w-full text-left text-danger"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
              setShowMenu(false);
            }}
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate">{receipt.productName}</h3>
          <div className="flex items-center space-x-2 text-sm text-text-muted">
            <Store className="w-4 h-4" />
            <span>{receipt.storeName}</span>
          </div>
        </div>
        <div className="flex items-center space-x-2 ml-3">
          <WarrantyBadge status={warrantyStatus} />
          <button
            className="p-1 rounded-md hover:bg-surface transition-colors opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Receipt Image Thumbnail */}
      {!expanded && (
        <div className="w-full h-32 bg-surface border border-border rounded-lg mb-3 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 bg-border rounded mx-auto mb-2"></div>
            <span className="text-xs text-text-muted">Receipt Image</span>
          </div>
        </div>
      )}

      {/* Expanded View */}
      {expanded && (
        <div className="space-y-4">
          {/* Full Receipt Image */}
          <div className="w-full h-64 bg-surface border border-border rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-border rounded mx-auto mb-4"></div>
              <span className="text-sm text-text-muted">Receipt Image</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Price</p>
                  <p className="font-medium">${receipt.price}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Purchase Date</p>
                  <p className="font-medium">{format(new Date(receipt.purchaseDate), 'MMM dd, yyyy')}</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Warranty Period</p>
                  <p className="font-medium">{receipt.warrantyPeriodMonths} months</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Warranty Expires</p>
                  <p className="font-medium">{format(new Date(receipt.warrantyExpiryDate), 'MMM dd, yyyy')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            {warrantyStatus !== 'expired' && (
              <button className="flex-1 bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2">
                <ExternalLink className="w-4 h-4" />
                <span>File Claim</span>
              </button>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onShare();
              }}
              className="flex-1 bg-surface border border-border text-text py-2 px-4 rounded-lg text-sm font-medium hover:bg-bg transition-colors flex items-center justify-center space-x-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      )}

      {/* Compact View Info */}
      {!expanded && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-text-muted">
              <DollarSign className="w-3 h-3" />
              <span>${receipt.price}</span>
            </div>
            <div className="flex items-center space-x-1 text-text-muted">
              <Calendar className="w-3 h-3" />
              <span>{format(new Date(receipt.purchaseDate), 'MMM dd')}</span>
            </div>
          </div>
          <div className="text-xs text-text-muted">
            Warranty expires {format(new Date(receipt.warrantyExpiryDate), 'MMM dd, yyyy')}
          </div>
        </div>
      )}
    </div>
  );
}