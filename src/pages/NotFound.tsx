import { NavLink } from "react-router";
import { Container } from "../components/ui/Container";

export function NotFound(){
  return(
    <Container addStyles="py-10 lg:py-20 flex flex-col gap-8 min-h-[60vh]">
      <p className="text-amber-600">404</p>
      <h1 className="text-4xl font-serif">
        <span className="text-slate-900">This table </span>
        <span className="italic text-amber-600">isn't set.</span>
      </h1>
      <p className="text-stone-600">The page you're looking for doesn't exist. It might have been moved, or the link could be incorrect.</p>


      <div className="flex gap-5 items-center flex-wrap">
        <NavLink to="/" className="bg-slate-900 text-white px-5 py-2 rounded-full transition-transform duration-300 hover:scale-110">
          <span>Back to home</span>
        </NavLink>

        <NavLink to="/menu" className="bg-white text-slate-900 border border-stone-200 px-5 py-2 rounded-full transition-transform duration-300 hover:scale-110">
          <span>See the menu</span>
        </NavLink>
      </div>
    </Container>
  )
}