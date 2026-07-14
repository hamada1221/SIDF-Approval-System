import React, { useState } from 'react';
import { Download, FileText, ImageIcon, MessageSquare, Maximize2, X, AlertCircle, CheckCircle2, Check, ArrowLeft } from 'lucide-react';
import pdfIconImg from '../assets/pdf.png';
import jpgIconImg from '../assets/img.png';
import chatIconImg from '../assets/chat.png';
import chatLogoImg from '../assets/ChatLogo.png';
import ApproveButton from './Ui/ApproveButton';
import RejectButton from './Ui/RejectButton';

export default function RequestDetails({ details, onCloseMobile }) {
  const [openDoc, setOpenDoc] = useState(null);
  const [commentPopup, setCommentPopup] = useState(null);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [showRejectSuccess, setShowRejectSuccess] = useState(false);
  const [showApproveSuccess, setShowApproveSuccess] = useState(false);

  const handleApproveSubmit = () => {
    setIsApproveModalOpen(false);
    setShowApproveSuccess(true);
    setTimeout(() => setShowApproveSuccess(false), 2500);
  };

  const handleRejectSubmit = () => {
    setIsRejectModalOpen(false);
    setShowRejectSuccess(true);
    setTimeout(() => setShowRejectSuccess(false), 2500);
  };

  if (!details) return null;

  return (
    <div className="flex-1 bg-white rounded-xl border-[1.5px] border-[#5ba443] shadow-sm flex flex-col overflow-hidden relative">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row h-auto md:h-[52px] border-b-[1.5px] border-[#5ba443] overflow-hidden shrink-0 font-messiri">
        <div className="bg-[#469e32] text-white px-4 md:px-6 py-2.5 md:py-0 flex items-center gap-3 font-bold text-[15px] md:text-[17px] min-w-0 md:min-w-[220px] relative min-h-[44px]">
          {onCloseMobile && (
            <button onClick={onCloseMobile} className="xl:hidden hover:bg-[#3b8729] p-1 rounded transition-colors shrink-0 relative z-10">
              <ArrowLeft size={18} strokeWidth={2.5} />
            </button>
          )}
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none md:static md:block md:w-auto flex-1 text-center md:text-left md:flex-none md:pt-0 z-0">
            {details.header.type}
          </span>
        </div>
        <div className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-6 py-2 md:py-0 bg-[#faecec]">
          <h2 className="text-[14px] md:text-[17px] font-semibold text-[#4b586d] mb-2 md:mb-0">{details.header.title}</h2>
          <div className="flex flex-wrap items-center gap-4 md:gap-6 h-full py-2 md:py-0 text-xs md:text-sm">
            <div className="flex flex-col justify-center h-8 md:h-9 border-l border-[#8a8075] pl-3 md:pl-4">
              <span className="text-[#4b586d] text-[10px] md:text-[11px] mb-0.5">Created On</span>
              <span className="font-bold text-[#4b586d] text-[12px] md:text-[13px] leading-tight">{details.header.createdOn}</span>
            </div>
            {details.header.status && (
              <div className="flex flex-col justify-center h-8 md:h-9 border-l border-[#8a8075] pl-3 md:pl-4">
                <span className="text-[#4b586d] text-[10px] md:text-[11px] mb-0.5">Status</span>
                <span className="font-bold text-[#4b586d] text-[12px] md:text-[13px] leading-tight">{details.header.status}</span>
              </div>
            )}
            {details.header.priority && (
              <div className="flex items-center gap-2 h-8 md:h-9 border-l border-[#8a8075] pl-3 md:pl-4">
                <span className="font-medium text-[#4b586d] text-[12px] md:text-[13px]">{details.header.priority}</span>
                <span className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full ${details.header.statusColor}`}></span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Approvals Flow & Action Buttons - STICKY TOP */}
      <div className="flex flex-col xl:flex-row justify-between items-start p-3 md:p-8 pb-3 md:pb-6 bg-white shrink-0 z-20 relative gap-3 xl:gap-0">
        <div className="absolute bottom-0 left-3 right-3 md:left-8 md:right-8 h-[3px] bg-[#469e32] rounded-full"></div>
        <div className="flex flex-nowrap md:gap-16 gap-6 w-full xl:w-auto overflow-x-auto hide-scrollbar pb-1 font-messiri">
          {details.approvers.map((approver, idx) => (
            <div key={idx} className="flex flex-col gap-1 min-w-[max-content] md:min-w-[120px]">
              <span className="text-[10px] md:text-sm text-gray-500 font-medium tracking-wide">{approver.role}</span>
              <span className={`text-[12px] md:text-base font-semibold text-gray-900 tracking-wide ${approver.name === 'Approver Name' ? 'font-roboto' : 'font-messiri'}`}>{approver.name}</span>
              <div className="relative flex items-center gap-1.5 md:gap-2">
                <span className={`flex items-center justify-center w-[55px] h-[16px] rounded-full text-[8.5px] font-semibold text-white leading-none ${
                  approver.statusType === 'warning' ? 'bg-[#FFB800]' :
                  approver.statusType === 'success' ? 'bg-[#17C964]' : 'bg-[#F90C0C]'
                }`}>
                  {approver.status}
                </span>
                {approver.hasComment && (
                  <img 
                    src={chatIconImg}
                    alt="Comment"
                    className="cursor-pointer hover:opacity-80 transition-opacity w-[13px] h-[13px] md:w-[15px] md:h-[15px] object-contain" 
                    onClick={(e) => {
                      if (commentPopup?.index === idx) {
                        setCommentPopup(null);
                      } else {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setCommentPopup({ 
                          index: idx,
                          x: rect.left + rect.width / 2,
                          y: rect.bottom + 12
                        });
                      }
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2 md:gap-4 w-full xl:w-auto mt-1 xl:mt-0">
          <RejectButton onClick={() => setIsRejectModalOpen(true)} />
          <ApproveButton onClick={() => setIsApproveModalOpen(true)} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 pt-8">

        {/* Details Grid */}
        {details.fields && (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-6 md:gap-y-8 gap-x-4 md:gap-x-6 mb-8">
            {details.fields.map((field, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <span className="text-sm text-[#45546E] whitespace-pre-line leading-tight">
                  {field.label}
                </span>
                <span className="font-semibold text-[#45546E] leading-tight">
                  {field.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Description Text */}
        {details.description && (
          <p className="text-[#45546E] text-sm leading-relaxed mb-10">
            {details.description}
          </p>
        )}

        {/* Attachments */}
        {details.attachments && (
          <div className="flex flex-wrap gap-4 md:gap-8 mb-10 text-left">
            {details.attachments.map((file, idx) => (
              <div 
                key={idx} 
                onClick={() => setOpenDoc(file)}
                className="flex items-center gap-4 bg-gray-50/40 p-2 pr-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer w-full md:w-[240px]"
              >
                <div className="flex shrink-0">
                  {file.type === 'pdf' ? <img src={pdfIconImg} alt="PDF" className="w-[30px] object-contain" /> : <img src={jpgIconImg} alt="Image" className="w-[30px] object-contain" />}
                </div>
                <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
                  <span className="text-[14px] font-semibold text-[#45546E] truncate">{file.name}</span>
                  <span className="text-[12px] text-[#45546E] opacity-70 mt-0.5">{file.size}</span>
                </div>
                <div className="pl-4 border-l border-gray-200 h-9 flex items-center justify-center shrink-0">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setOpenDoc(file); }}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <Download size={18} className="text-[#519d2a]" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Item Details */}
        {/* Item Details */}
        <div className="flex flex-col gap-8">
          {details.items && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-3">Item Details</h3>
              <div className="border border-gray-200 rounded-lg overflow-x-auto w-full custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#469e32] text-white">
                      <th className="py-1.5 px-3 text-xs font-medium w-16 whitespace-nowrap">Item No</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50">Short Text</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-24">Quantity</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-20">UOM</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-32">Total Price</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50">Plant</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-32">PR</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-24 whitespace-nowrap">PR Item</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.items.map((item, idx) => (
                      <tr key={idx} className="bg-white border-b border-gray-100 last:border-0 hover:bg-gray-50">
                        <td className="py-1.5 px-3 text-[13px] text-gray-700">{item.no}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.shortText}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.qty}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.uom}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.price}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.plant}</td>
                        <td className="py-1.5 px-3 text-[13px] text-blue-500 border-l border-gray-200 cursor-pointer hover:underline">{item.pr}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.prItem}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {details.serviceItems && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-3">Service Line Item Details</h3>
              <div className="border border-gray-200 rounded-lg overflow-x-auto w-full custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#469e32] text-white">
                      <th className="py-1.5 px-3 text-xs font-medium w-16 whitespace-nowrap">Item No</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-16 whitespace-nowrap">S. NO</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50">Service Short Text</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-32">Total Price</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-20">UOM</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-32">Unit Price</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-32">Net Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.serviceItems.map((item, idx) => (
                      <tr key={idx} className="bg-white border-b border-gray-100 last:border-0 hover:bg-gray-50">
                        <td className="py-1.5 px-3 text-[13px] text-gray-700">{item.no}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.sNo}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.shortText}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.totalPrice}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.uom}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.unitPrice}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.netPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {details.accountItems && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-3">Account Assignment Details</h3>
              <div className="border border-gray-200 rounded-lg overflow-x-auto w-full custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#469e32] text-white">
                      <th className="py-1.5 px-3 text-xs font-medium w-16 whitespace-nowrap">Item No</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-16 whitespace-nowrap">S. NO</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50">GL Account</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50">Cost Center</th>
                      <th className="py-1.5 px-3 text-xs font-medium border-l border-white/50 w-40 whitespace-nowrap">Fund Center</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.accountItems.map((item, idx) => (
                      <tr key={idx} className="bg-white border-b border-gray-100 last:border-0 hover:bg-gray-50">
                        <td className="py-1.5 px-3 text-[13px] text-gray-700">{item.no}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.sNo}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.glAccount}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.costCenter}</td>
                        <td className="py-1.5 px-3 text-[13px] text-gray-700 border-l border-gray-200">{item.fundCenter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Floating Action Button at Bottom Right */}
      <button className="absolute bottom-0 right-1 z-40 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center">
         <img src={chatLogoImg} alt="Chat" className="w-[95px] h-[95px] md:w-[105px] md:h-[105px] object-contain" />
      </button>

      {/* Document Modal */}
      {openDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 lg:p-6">
          <div 
            className="absolute inset-0 bg-black/20" 
            onClick={() => setOpenDoc(null)}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-[85vw] md:w-[85vw] lg:w-full max-w-[680px] flex flex-col overflow-hidden h-[70vh] md:h-[75vh] lg:h-[85vh]">
            <div className="flex items-center justify-between px-6 py-3.5 bg-[#469e32] text-white shrink-0">
              <span className="font-medium text-[13.5px]">Document Name.pdf</span>
              <div className="flex items-center gap-4">
                <button className="hover:opacity-80 transition-opacity">
                  <Download size={16} />
                </button>
                <button className="hover:opacity-80 transition-opacity">
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="p-8 overflow-y-auto custom-scrollbar text-[12.5px] leading-[2.6] text-gray-800">
              <h3 className="font-bold text-[14px] mb-4">Document 01</h3>
              
              <p className="mb-4 text-justify">
                Fun fun fun. Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Phasellus facilisis odio
                sed mi. Curabitur suscipit. Nullam vel nisl. Etiam semper ipsum ut lectus. Proin aliquam, erat
                eget pharetra commodo, eros mi condimentum quam, sed commodo justo quam ut velit. Integer
                a erat. Cras laoreet ligula cursus enim. Aenean scelerisque velit et tellus. Vestibulum dictum
                aliquet sem. Nulla facilisi. Vestibulum accumsan ante vitae elit. Nulla erat dolor, blandit in,
                rutrum quis, semper pulvinar, enim. Nullam varius congue risus. Vivamus sollicitudin, metus ut
                interdum eleifend, nisl tellus pellentesque elit, tristique accumsan eros quam et risus.
                Suspendisse libero odio, mattis sit amet, aliquet eget, hendrerit vel, nulla. Sed vitae augue.
              </p>
              <p className="mb-4 text-justify">
                Aliquam erat volutpat. Aliquam feugiat vulputate nisl. Suspendisse quis nulla pretium ante
                pretium mollis. Proin velit ligula, sagittis at, egestas a, pulvinar quis, nisl. Pellentesque sit amet
                lectus. Praesent pulvinar, nunc quis iaculis sagittis, justo quam lobortis tortor, sed vestibulum
                dui metus venenatis est. Nunc cursus ligula. Nulla facilisi. Phasellus ullamcorper consectetuer
                ante. Duis tincidunt, urna id condimentum luctus, nibh ante vulputate sapien, id sagittis massa
                orci ut enim. Pellentesque vestibulum convallis sem. Nulla consequat quam ut nisl. Nullam est.
              </p>
              <p className="text-justify">
                Curabitur tincidunt dapibus lorem. Proin velit turpis, scelerisque sit amet, iaculis nec, rhoncus
                ac, ipsum. Phasellus lorem aDonec lacinia, neque a luctus aliquet, pede massa imperdiet ante, at
                varius lorem pede sed sapien. Fusce erat nibh, aliquet in, eleifend eget, commodo eget, erat.
                Fusce consectetuer. Cras risus tortor, porttitor nec, tristique sed, convallis semper, eros. Fusce
                vulputate ipsum a mauris.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Comment Popup Portal */}
      {commentPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center lg:block p-4 pointer-events-none">
          <div 
            className="absolute inset-0 bg-black/20 pointer-events-auto"
            onClick={() => setCommentPopup(null)}
          ></div>
          <div 
            style={{
              '--popup-left': `${commentPopup.x}px`,
              '--popup-top': `${commentPopup.y}px`
            }}
            className="relative lg:absolute lg:left-[var(--popup-left)] lg:top-[var(--popup-top)] lg:-translate-x-1/2 w-full max-w-[280px] md:max-w-[400px] bg-white rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.15)] z-[110] py-8 px-6 md:px-8 text-center pointer-events-auto"
          >
            <p className="text-[#4b586d] text-[13px] md:text-[15px] leading-[1.7] md:leading-[1.8] font-serif">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. In turpis massa, vulputate id risus nec, auctor lobortis magna.
            </p>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {isRejectModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/20" 
            onClick={() => setIsRejectModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[420px] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 bg-[#ff0e0e] text-white shrink-0">
              <div className="flex items-center gap-2">
                <AlertCircle size={20} className="text-white" strokeWidth={1.5} />
                <span className="font-semibold text-[16px] tracking-wide mt-0.5">Confirm Reject</span>
              </div>
              <button 
                onClick={() => setIsRejectModalOpen(false)}
                className="hover:opacity-80 transition-opacity"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            
            <div className="px-6 py-6 flex flex-col gap-5">
              <p className="text-center font-bold text-[#45546E] text-[16px]">
                Are You Sure Want To Decline This Request
              </p>
              
              <div className="relative">
                <textarea 
                  className="w-full h-24 border border-gray-300 rounded-xl p-3 px-4 text-sm text-gray-700 focus:outline-none focus:border-[#ff0e0e] focus:ring-1 focus:ring-[#ff0e0e] resize-none transition-colors peer"
                  placeholder=" "
                ></textarea>
                <div className="absolute top-3 left-4 text-[13.5px] text-gray-400 pointer-events-none peer-focus:hidden peer-[:not(:placeholder-shown)]:hidden flex">
                  Comments<span className="text-[#ff0e0e] ml-0.5 font-bold">*</span>
                </div>
              </div>
              
              <button 
                onClick={handleRejectSubmit}
                className="w-full py-2.5 bg-[#ff0e0e] hover:bg-[#e00808] text-white text-[15px] font-bold rounded-xl transition-colors shadow-sm"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approve Modal */}
      {isApproveModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/20" 
            onClick={() => setIsApproveModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[420px] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 bg-[#1ebe5d] text-white shrink-0">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-white" strokeWidth={1.5} />
                <span className="font-semibold text-[16px] tracking-wide mt-0.5">Confirm Approval</span>
              </div>
              <button 
                onClick={() => setIsApproveModalOpen(false)}
                className="hover:opacity-80 transition-opacity"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            
            <div className="px-6 py-6 flex flex-col gap-6 pb-8">
              <p className="text-center font-bold text-[#45546E] text-[16px] leading-relaxed mx-2">
                Are You Sure Want To<br />Approve This Request
              </p>
              
              <button 
                onClick={handleApproveSubmit}
                className="w-full py-2.5 bg-[#1ebe5d] hover:bg-[#19a551] text-white text-[15px] font-bold rounded-xl transition-colors shadow-sm"
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Reject Success Modal */}
      {showRejectSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20" onClick={() => setShowRejectSuccess(false)}></div>
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[420px] py-14 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-200">
            <div className="w-[84px] h-[84px] bg-[#fb1818] rounded-full flex items-center justify-center mb-6 shadow-sm">
              <Check size={44} className="text-transparent" strokeWidth={1.5} />
              <div className="absolute flex items-center justify-center">
                 <X size={36} className="text-white" strokeWidth={2} />
              </div>
            </div>
            <h3 className="text-[#3c4a63] text-[18px] font-bold">Request Declined</h3>
          </div>
        </div>
      )}

      {/* Approve Success Modal */}
      {showApproveSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20" onClick={() => setShowApproveSuccess(false)}></div>
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[420px] py-14 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-200">
            <div className="w-[84px] h-[84px] bg-[#3fd525] rounded-full flex items-center justify-center mb-6 shadow-sm">
              <Check size={44} className="text-white relative top-0.5" strokeWidth={2.5} />
            </div>
            <h3 className="text-[#3c4a63] text-[18px] font-bold">Approved Successfully!</h3>
          </div>
        </div>
      )}
    </div>
  );
}
