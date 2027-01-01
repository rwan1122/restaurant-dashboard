import { Outlet } from "react-router";
import { Sidebar } from "../components/Sidebar";


export function AdminLayout(){
  
  return(
    <div className="flex">
      {/* sidebar */}
      <Sidebar />

      {/* outlet */}
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}