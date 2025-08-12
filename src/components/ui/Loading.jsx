import React from 'react';
import { cn } from '../../utils/cn';

const Loading = ({
  size = 'md',
  variant = 'spinner',
  className,
  text,
  fullScreen = false,
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  const Spinner = () => (
    <svg
      className={cn('animate-spin', sizes[size])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );

  const Dots = () => (
    <div className="flex space-x-1">
      <div className={cn('bg-current rounded-full animate-bounce', sizes[size])} style={{ animationDelay: '0ms' }}></div>
      <div className={cn('bg-current rounded-full animate-bounce', sizes[size])} style={{ animationDelay: '150ms' }}></div>
      <div className={cn('bg-current rounded-full animate-bounce', sizes[size])} style={{ animationDelay: '300ms' }}></div>
    </div>
  );

  const Pulse = () => (
    <div className={cn('bg-current rounded-full animate-pulse', sizes[size])}></div>
  );

  const renderVariant = () => {
    switch (variant) {
      case 'dots':
        return <Dots />;
      case 'pulse':
        return <Pulse />;
      default:
        return <Spinner />;
    }
  };

  const content = (
    <div className={cn('flex flex-col items-center justify-center space-y-2', className)}>
      <div className="text-indigo-600">
        {renderVariant()}
      </div>
      {text && (
        <p className="text-sm text-gray-600 animate-pulse">{text}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return content;
};

export default Loading;
