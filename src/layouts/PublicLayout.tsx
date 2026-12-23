import { Outlet } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function PublicLayout(){
  return(
    <div className="bg-cream h-lvh">
      {/* header */}
      <Header />

      <hr className="border-stone-200 "/>

      {/* outlet */}
      <Outlet />

      {/* footer */}
      <Footer />
    </div>
  )
}