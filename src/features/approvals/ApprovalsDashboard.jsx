import React, { useState } from 'react';
import RequestList from '../../components/RequestList';
import RequestDetails from '../../components/RequestDetails';
import { Search, Filter, ChevronRight, X } from 'lucide-react';
import { purchaseOrderDetails, purchaseRequestDetails, leaveRequestDetails, requestsList } from '../../mock/data';

export default function ApprovalsDashboard() {
  const [selectedId, setSelectedId] = useState(requestsList[0].id);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isByDateOpen, setIsByDateOpen] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [isMobileDetailsOpen, setIsMobileDetailsOpen] = useState(false);

  const displayedRequests = showUnreadOnly ? requestsList.filter(r => r.isUnread) : requestsList;
  const unreadCount = requestsList.filter(r => r.isUnread).length || 30; // Fallback to 30 for mock visuals

  const currentDetails = selectedId === "PR 1000001145" 
    ? purchaseRequestDetails 
    : selectedId === "LR 87734682"
    ? leaveRequestDetails
    : purchaseOrderDetails;

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Dark Overlay for Filter */}
      {isFilterOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 transition-opacity" 
          onClick={() => setIsFilterOpen(false)}
        ></div>
      )}

      {/* Top Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center gap-4 shrink-0">
        <div className="flex w-full xl:w-80 shrink-0">
          <div className="flex flex-1 w-full h-[42px] border border-[#469e32] rounded-lg bg-white shadow-sm focus-within:ring-1 focus-within:ring-[#469e32]">
            <div className="flex items-center justify-center pl-3 pr-1 text-[#469e32] bg-white rounded-l-lg">
              <Search size={20} strokeWidth={1.5} />
            </div>
            <input 
              type="text" 
              placeholder="Search here" 
              className="flex-1 px-2 h-full bg-white text-gray-600 placeholder-gray-300 text-sm font-messiri focus:outline-none min-w-0"
            />
            <div className={`relative flex ${isFilterOpen ? 'z-50' : 'z-20'}`}>
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center justify-center px-4 text-white transition-colors rounded-r-lg h-full ${isFilterOpen ? 'bg-[#43821a]' : 'bg-[#469e32] hover:bg-[#43821a]'}`}
              >
                <Filter size={18} strokeWidth={1.5} />
              </button>

              {/* Filter Dropdown */}
              {isFilterOpen && (
                <div className="absolute top-[calc(100%+12px)] right-0 xl:right-auto xl:left-1/2 xl:-translate-x-1/2 w-[270px] xl:w-[260px] bg-white border border-gray-200 rounded-[20px] shadow-2xl z-50 p-5 origin-top-right xl:origin-top text-gray-700 xl:text-[#4b586d]">
                  
                  <div className="mb-2">
                    <h4 className="text-[11px] font-bold text-gray-500 xl:text-[#7b8193] mb-3 tracking-wider px-2">Type</h4>
                    <div className="flex flex-col gap-1.5 xl:gap-2">
                      {[
                        { label: 'Purchase Request', count: '(29)' },
                        { label: 'Purchase Order', count: '(12)' },
                        { label: 'Leave Request', count: '(2)' },
                        { label: 'Travel Request', count: '(5)' },
                      ].map((item, i) => (
                        <label key={i} className="flex items-center gap-2 cursor-pointer hover:bg-black/5 px-2 py-1 xl:py-0.5 rounded-lg transition-colors">
                          <div className="w-[15px] h-[15px] xl:w-[14px] xl:h-[14px] rounded-[3px] border-[1.5px] border-primary-600 xl:border-[#469e32] bg-transparent flex-shrink-0"></div>
                          <span className="text-sm xl:text-[13px] font-medium text-gray-700 xl:text-[#4b586d]">{item.label}</span>
                          <span className="text-sm xl:text-[13px] font-medium text-red-500 xl:text-[#fb4b20]">{item.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold text-gray-500 xl:text-[#7b8193] mb-3 mt-4 tracking-wider px-2">Priority</h4>
                    <div className="flex flex-col gap-1.5 xl:gap-2">
                      <span className="text-sm xl:text-[13px] font-medium text-gray-700 xl:text-[#4b586d] cursor-pointer hover:bg-black/5 px-2 py-1.5 xl:py-1 rounded-lg transition-colors">Due</span>
                      <span className="text-sm xl:text-[13px] font-medium text-gray-700 xl:text-[#4b586d] cursor-pointer hover:bg-black/5 px-2 py-1.5 xl:py-1 rounded-lg transition-colors">Not Due</span>
                      
                      <div className="relative group mt-1">
                        <div 
                          onClick={() => setIsByDateOpen(!isByDateOpen)}
                          className="flex items-center justify-between px-3 py-1.5 bg-white hover:bg-gray-50 transition-colors rounded-lg cursor-pointer text-sm xl:text-[13px] font-medium text-gray-700 xl:text-[#4b586d] mx-1"
                        >
                          <span>By Date</span>
                          <ChevronRight size={15} className={`text-gray-600 xl:text-[#469e32] transition-transform ${isByDateOpen ? 'rotate-90' : ''}`} />
                        </div>

                        {isByDateOpen && (
                          <div className="absolute bottom-[calc(100%+4px)] right-0 xl:bottom-auto xl:top-1/2 xl:-translate-y-1/2 xl:right-auto xl:left-[calc(100%+12px)] w-44 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-gray-100 py-3 z-50">
                            {['Today', 'Last 7 Days', 'Last 14 days', 'Last 1 Month', 'Last 3 Months', 'Last 6 Months', 'Last 1 Year'].map((option, idx) => (
                              <div 
                                key={idx}
                                className="px-5 py-2 text-sm xl:text-[13px] font-medium text-gray-600 xl:text-[#4b586d] hover:bg-gray-50 hover:text-gray-900 cursor-pointer transition-colors"
                              >
                                {option}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end px-1">
                    <button className="px-5 py-1.5 bg-primary-700 xl:bg-[#469e32] text-white text-sm xl:text-[13px] font-bold rounded-lg xl:rounded-xl hover:bg-primary-800 xl:hover:bg-[#3b8729] transition-colors shadow-sm">
                      Apply
                    </button>
                  </div>

                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3 xl:ml-4 overflow-x-auto pb-2 xl:pb-0 custom-scrollbar hide-scrollbar w-full xl:w-auto">
          <button 
            onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            className={`flex items-center justify-between gap-[6px] px-[12px] py-[9px] w-[136px] h-[42px] border-[1px] rounded-[12px] text-[13px] font-medium shadow-sm transition-colors shrink-0 ${
              showUnreadOnly 
                ? 'bg-[#fb4b20] border-[#fb4b20] text-white' 
                : 'bg-white border-[#fb4b20] text-[#fb4b20] hover:bg-orange-50'
            }`}
          >
            Unread ({unreadCount > 0 ? unreadCount : 30})
            <div className={`w-8 h-4 rounded-full flex items-center p-0.5 relative transition-colors ${showUnreadOnly ? 'bg-white' : 'bg-[#E52C27]'}`}>
              <div className={`w-3 h-3 rounded-full absolute shadow-sm transition-all ${showUnreadOnly ? 'bg-[#E52C27] right-0.5' : 'bg-white left-0.5'}`}></div>
            </div>
          </button>
          
          <button className="flex items-center gap-2 px-4 h-[42px] bg-white border border-[#519d2a] text-gray-700 rounded-[12px] text-sm font-medium hover:bg-gray-50 shadow-sm shrink-0">
            Purchase Order <span className="text-[#fb4b20]">(12)</span>
            <span className="flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#519d2a] text-white text-[10px] font-bold">×</span>
          </button>

          <button className="flex items-center gap-2 px-4 h-[42px] bg-white border border-[#519d2a] text-gray-700 rounded-[12px] text-sm font-medium hover:bg-gray-50 shadow-sm shrink-0">
            Purchase Request <span className="text-[#fb4b20]">(29)</span>
            <span className="flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#519d2a] text-white text-[10px] font-bold">×</span>
          </button>
        </div>

        {/* Pending Actions Message */}
        <div className={`xl:ml-auto w-full xl:w-auto shrink-0 transition-opacity duration-300 ${showUnreadOnly ? 'opacity-0 pointer-events-none hidden xl:flex' : 'opacity-100 flex'}`}>
          <div className="flex items-center h-[42px] gap-2 md:gap-12 px-3 md:px-5 bg-gradient-to-r from-[#d1d4db] to-[#bebfc5] rounded-xl border border-white/50 shadow-sm w-full">
            <span className="text-[#646f90] font-medium text-[11.5px] md:text-[13.5px] truncate">Mr. Ahmed you have 15 pending Actions for Review</span>
            <button className="shrink-0 flex items-center justify-center w-4 h-4 bg-[#646f90] hover:bg-[#535b7a] transition-colors rounded-full text-[#d1d4db] ml-auto">
              <X size={10} strokeWidth={4} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Panels */}
      <div className="flex flex-col xl:flex-row gap-4 flex-1 min-h-0 relative">
        <RequestList 
          requests={displayedRequests} 
          selectedId={selectedId} 
          onSelect={(id) => { 
            setSelectedId(id); 
            setIsMobileDetailsOpen(true); 
          }} 
        />
        
        <div className={`fixed top-16 left-0 right-0 bottom-0 z-[60] bg-[#f4f7f6] p-4 pb-20 md:pb-6 xl:bg-transparent xl:p-0 xl:static xl:z-auto ${isMobileDetailsOpen ? 'flex' : 'hidden'} xl:flex flex-1 min-h-0`}>
          <RequestDetails 
            details={currentDetails} 
            onCloseMobile={() => setIsMobileDetailsOpen(false)} 
          />
        </div>
      </div>
    </div>
  );
}
