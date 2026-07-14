import React from 'react';
import { Paperclip } from 'lucide-react';

export default function RequestList({ requests = [], selectedId, onSelect }) {
  const groupedRequests = requests.reduce((acc, req) => {
    if (!acc[req.group]) acc[req.group] = [];
    acc[req.group].push(req);
    return acc;
  }, {});

  return (
    <div className="w-full xl:w-[320px] bg-white rounded-xl border-[1.5px] border-[#5ba443] shadow-sm flex flex-col overflow-hidden shrink-0 h-full font-roboto">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-3 relative">
        {Object.entries(groupedRequests).map(([group, items], groupIndex) => (
          <div key={group} className={groupIndex !== 0 ? 'mt-6' : ''}>
            {group === 'Yesterday' && (
              <h3 className="text-xs font-semibold text-gray-400 mb-2 pl-2">Yesterday</h3>
            )}
              <div className="flex flex-col gap-2 relative z-10">
                {items.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = selectedId === item.id;

                  return (
                    <div key={idx} className="flex flex-col">
                      <div
                        onClick={() => onSelect(item.id)}
                        className={`p-3 rounded-lg flex items-start gap-4 cursor-pointer transition-colors ${isActive ? 'bg-[#faecec]' : 'hover:bg-gray-50'
                          }`}
                      >
                        {/* Icon with dot */}
                        <div className="relative flex flex-col items-center mt-1">
                          {item.isUnread && (
                            <div className="w-2.5 h-2.5 rounded-full bg-[#fb4b20] absolute -top-1 -right-1 z-20 border-[1.5px] border-white"></div>
                          )}
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${isActive ? 'bg-[#519d2a] border-[#519d2a] text-white' : 'bg-white border-[#61a93b] text-[#61a93b]'}`}>
                            {Icon && Icon.on && Icon.off ? (
                              <img src={isActive ? Icon.on : Icon.off} alt="" className="w-5 h-5 object-contain" />
                            ) : (
                              <Icon size={20} />
                            )}
                          </div>
                        </div>

                        {/* Full Content */}
                        <div className="flex flex-col flex-1 min-w-0 h-full justify-center">
                          {/* Top: ID and Priority */}
                          <div className="flex items-center justify-between w-full">
                            <span className={`text-[13px] font-medium truncate ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`}>{item.id}</span>
                            <div className="flex items-center gap-1.5 shrink-0 pl-2">
                              <span className={`text-[10px] ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`}>{item.priority}</span>
                              <span className={`w-2 h-2 rounded-full ${item.statusColor}`}></span>
                            </div>
                          </div>

                          {/* Bottom: Info and Attachments */}
                          <div className="flex justify-between items-end w-full mt-0.5">
                            <div className="flex flex-col flex-1 min-w-0 pr-2">
                              <div className={`text-[15px] leading-tight truncate ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`}>
                                {item.requester}
                              </div>
                              <div className={`text-[14.5px] font-bold leading-tight mt-0.5 truncate ${isActive ? 'text-[#397a1f]' : 'text-[#394a5f]'}`}>
                                {item.typeLabel}
                              </div>
                              <div className={`text-[13px] leading-tight mt-0.5 truncate ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`}>
                                {item.description}
                              </div>
                            </div>

                            <div className="flex flex-col items-center shrink-0">
                              <Paperclip size={18} className={`-rotate-45 mb-0.5 ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`} strokeWidth={1.5} />
                              <span className={`text-[11px] font-medium ${isActive ? 'text-[#519d2a]' : 'text-[#4b586d]'}`}>{item.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {idx < items.length - 1 && (
                        <div className="h-px bg-[#eaeaea] mx-2 mt-2"></div>
                      )}
                    </div>
                  );
                })}
              </div>
          </div>
        ))}
      </div>
    </div>
  );
}
