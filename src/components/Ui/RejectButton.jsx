import React from 'react';

export default function RejectButton({ onClick, className = '', children }) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 xl:flex-none px-4 md:px-8 py-1.5 md:py-2.5 bg-[#F90C0C] hover:bg-red-800 text-white text-[13px] md:text-base font-semibold rounded-md md:rounded-lg shadow-sm transition-colors tracking-wide ${className}`}
    >
      {children || 'Reject'}
    </button>
  );
}
