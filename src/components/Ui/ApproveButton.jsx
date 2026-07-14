import React from 'react';

export default function ApproveButton({ onClick, className = '', children }) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 xl:flex-none px-4 md:px-8 py-1.5 md:py-2.5 bg-[#17C964] hover:bg-[#0b7336] text-white text-[13px] md:text-base font-semibold rounded-md md:rounded-lg shadow-sm transition-colors tracking-wide ${className}`}
    >
      {children || 'Approve'}
    </button>
  );
}
