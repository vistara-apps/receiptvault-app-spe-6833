import React from 'react';
import { clsx } from 'clsx';
import { Shield, Clock, AlertTriangle } from 'lucide-react';

export function WarrantyBadge({ status, variant = 'default' }) {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'active':
        return {
          label: 'Active',
          icon: Shield,
          className: 'warranty-badge active'
        };
      case 'expiring-soon':
        return {
          label: 'Expiring',
          icon: Clock,
          className: 'warranty-badge expiring-soon'
        };
      case 'expired':
        return {
          label: 'Expired',
          icon: AlertTriangle,
          className: 'warranty-badge expired'
        };
      default:
        return {
          label: 'Unknown',
          icon: Shield,
          className: 'warranty-badge'
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <div className={clsx(config.className, 'flex items-center space-x-1')}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </div>
  );
}