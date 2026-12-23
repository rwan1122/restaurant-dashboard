import { Outlet } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function PublicLayout(){
  return(
    <div className="bg-cream min-h-screen flex flex-col">
      {/* header */}
      <Header />

      <hr className="border-stone-200 "/>

      {/* outlet */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* footer */}
      <Footer />
    </div>
  )
}