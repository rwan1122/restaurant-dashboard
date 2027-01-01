import { useState } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "../components/Sidebar";


export function AdminLayout(){
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  return(
    <div className="flex">
      {/* sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {isSidebarOpen&&
        <div className="fixed inset-0 bg-black/40 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      }

      {/* outlet */}
      <div className="flex-1 min-w-0">
        <Outlet context={{openSidebar: () => setIsSidebarOpen(true)}} />
      </div>
    </div>
  )
}