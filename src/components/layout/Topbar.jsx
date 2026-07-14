import React from 'react';
import { Search, Clock, Globe, Bell } from 'lucide-react';
import logoLeft from '../../assets/Layer_1-2.png';
import lineSeparator from '../../assets/Line 225.png';
import headingRight from '../../assets/Heading 1.png';

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b-[4px] border-[#469e32] flex items-center justify-between px-3 md:px-6 shrink-0 shadow-sm relative z-20">
      
      {/* Left Section (Logos) */}
      <div className="flex items-center gap-2 md:gap-5 w-auto shrink-0">
        <img src={logoLeft} alt="SIDF Logo" className="h-10 object-contain" />
        <img src={lineSeparator} alt="|" className="hidden sm:block h-8 md:h-10 object-contain" />
        <img src={headingRight} alt="Central Approval System" className="hidden sm:block h-[14px] md:h-[18px] xl:h-[22px] object-contain pl-1 shrink" />
      </div>

      {/* Middle Section (Search - Desktop Only) */}
      <div className="hidden xl:flex flex-1 max-w-[700px] mx-10 relative bg-[#f4f5f6] rounded-lg items-center transition-all">
        <Search className="absolute left-3 text-gray-400" size={17} />
        <input 
          type="text" 
          placeholder="Search" 
          className="w-full pl-10 pr-4 py-[9px] bg-transparent border border-transparent rounded-lg focus:bg-white focus:border-[#469e32] focus:ring-1 focus:ring-[#469e32] outline-none text-gray-700 text-[14px] font-['Inter'] font-normal leading-none tracking-[-0.15px]"
        />
      </div>

      {/* Spacer for small screens where search is hidden */}
      <div className="flex-1 xl:hidden"></div>

      {/* Right Section (Profile & Nav) */}
      <div className="flex items-center gap-4 md:gap-6 shrink-0">
        <div className="hidden lg:flex items-center gap-2 bg-white border border-[#7ba864] rounded-md px-3 py-1 text-[15px] font-medium text-gray-800 shadow-sm">
          <Clock size={18} className="text-gray-800" strokeWidth={1.5} />
          Due Today: 3
        </div>
        
        <div className="hidden sm:flex items-center gap-2 text-gray-600 cursor-pointer hover:text-gray-900 text-sm font-medium">
          <Globe size={18} />
          EN
        </div>

        <div className="relative cursor-pointer text-gray-600 hover:text-gray-900">
          <Bell size={20} />
          <span className="absolute -top-1.5 -right-1.5 bg-primary-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
            3
          </span>
        </div>

        <div className="flex items-center gap-2 md:gap-3 ml-1 md:ml-2 border-l border-gray-200 pl-3 md:pl-6 cursor-pointer">
          <div className="shrink-0 w-7 h-7 md:w-9 md:h-9 rounded-full bg-slate-800 text-white flex items-center justify-center text-[11px] md:text-sm font-semibold">
            AF
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] md:text-sm font-semibold text-gray-900 leading-tight truncate max-w-[80px] md:max-w-[150px]">Ahmed Al-Faisal</span>
            <span className="text-[10px] md:text-xs text-gray-500 leading-tight mt-0.5 truncate max-w-[80px] md:max-w-[150px]">Senior Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
}
