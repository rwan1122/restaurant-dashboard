import { Outlet } from "react-router";
import { Header } from "../components/Header";

export function PublicLayout(){
  return(
    <div className="bg-cream h-lvh">
      {/* header */}
      <Header />

      <hr className="border-stone-200 "/>

      {/* outlet */}
      <Outlet />

      {/* footer */}
      <div>

      </div>
    </div>
  )
}