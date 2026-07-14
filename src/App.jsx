import React from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import ApprovalsDashboard from './features/approvals/ApprovalsDashboard';

function App() {
  return (
    <div className="flex flex-col h-screen bg-[#f4f7f6] overflow-hidden font-sans pb-16 md:pb-0">
      <Topbar />
      <div className="flex flex-col md:flex-row flex-1 min-h-0 overflow-hidden">
        <Sidebar className="absolute bottom-0 w-full z-50 md:relative" />
        <main className="flex-1 overflow-auto md:overflow-hidden p-4 md:p-6 h-full">
          <ApprovalsDashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
