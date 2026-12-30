import { Outlet } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ScrollToTopButton } from "../components/ui/ScrollToTopButton";
import { ScrollToTopOnNavigate } from "../components/ui/ScrollToTopOnNavigate";

export function PublicLayout(){
  return(
    <div className="bg-cream min-h-screen flex flex-col">
      {/* header */}
      <Header />

      <hr className="border-stone-200 "/>

      {/* outlet */}
      <main className="flex-1">
        <Outlet />

        <ScrollToTopOnNavigate />
      </main>

      <ScrollToTopButton />

      {/* footer */}
      <Footer />
    </div>
  )
}