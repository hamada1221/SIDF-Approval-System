import React from 'react';
import gridViewIcon from '../../assets/grid_view.png';
import inboxIconImg from '../../assets/inbox.png';
import approveIconImg from '../../assets/approve.png';
import rejectIconImg from '../../assets/reject.png';

const ImageIconWrapper = ({ src, size, className, fill, alt }) => {
  const isFilled = fill === 'white';
  return (
    <img 
      src={src} 
      alt={alt} 
      width={size} 
      height={size} 
      className={className}
      style={{
        objectFit: 'contain',
        ...(isFilled ? { filter: 'brightness(0) invert(1)' } : {})
      }}
    />
  );
};

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: (props) => <ImageIconWrapper src={gridViewIcon} alt="Dashboard" {...props} /> },
  { id: 'inbox', label: 'Inbox', icon: (props) => <ImageIconWrapper src={inboxIconImg} alt="Inbox" {...props} />, isActive: true },
  { id: 'approved', label: 'Approved', icon: (props) => <ImageIconWrapper src={approveIconImg} alt="Approved" {...props} /> },
  { id: 'rejected', label: 'Rejected', icon: (props) => <ImageIconWrapper src={rejectIconImg} alt="Rejected" {...props} /> },
];

export default function Sidebar() {
  return (
    <aside className="fixed bottom-0 left-0 w-full md:w-24 md:relative bg-white flex flex-row md:flex-col items-center md:pt-1 md:pb-4 md:my-6 z-[70] md:z-10 shrink-0 border-t md:border-t-[1px] md:border-b md:border-r border-x-0 border-[#469e32] rounded-t-[16px] md:rounded-none md:rounded-r-[16px] overflow-hidden shadow-[0_-4px_10px_rgba(0,0,0,0.05)] md:shadow-sm">
      <div className="flex flex-row md:flex-col justify-around md:justify-start gap-0 w-full overflow-x-auto hide-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`relative flex flex-col items-center justify-center gap-1 md:gap-2.5 py-3 md:py-6 w-full min-w-[70px] ${
                item.isActive
                  ? 'bg-[#469e32] text-white'
                  : 'text-gray-800 bg-white'
              }`}
            >
              <Icon 
                size={26} 
                className={item.isActive ? 'text-[#469e32]' : 'text-gray-800'} 
                fill={item.isActive ? 'white' : 'none'}
                strokeWidth={item.isActive ? 1.5 : 1.5}
              />
              <span className={`text-[10px] md:text-[13px] font-medium ${item.isActive ? 'text-white' : 'text-gray-900'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
