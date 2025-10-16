import React from 'react';
import { clsx } from 'clsx';
import { X, AlertTriangle, CheckCircle, Info, Shield } from 'lucide-react';

export function NotificationToast({ type, content, onDismiss, variant = 'default' }) {
  const getTypeConfig = (type) => {
    switch (type) {
      case 'warranty-alert':
        return {
          icon: AlertTriangle,
          className: 'border-warning/20 bg-warning/5',
          iconClassName: 'text-warning'
        };
      case 'claim-ready':
        return {
          icon: Shield,
          className: 'border-primary/20 bg-primary/5',
          iconClassName: 'text-primary'
        };
      case 'success':
        return {
          icon: CheckCircle,
          className: 'border-success/20 bg-success/5',
          iconClassName: 'text-success'
        };
      default:
        return {
          icon: Info,
          className: 'border-border',
          iconClassName: 'text-text-muted'
        };
    }
  };

  const config = getTypeConfig(type);
  const Icon = config.icon;

  return (
    <div className="fixed top-4 left-4 right-4 z-50 max-w-md mx-auto">
      <div className={clsx(
        'notification-toast p-4 flex items-start space-x-3',
        config.className
      )}>
        <Icon className={clsx('w-5 h-5 flex-shrink-0 mt-0.5', config.iconClassName)} />
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed">{content}</p>
        </div>
        <button
          onClick={onDismiss}
          className="p-1 hover:bg-surface rounded-md transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4 text-text-muted" />
        </button>
      </div>
    </div>
  );
}