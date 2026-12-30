import { NavLink } from "react-router";
import { Container } from "../components/ui/Container";

export function Home(){
  return(
    <Container addStyles="grid grid-cols-1 lg:grid-cols-2 items-center gap-20 py-10 lg:py-20">
      {/* left side */}
      <div className="flex flex-col gap-7">
        <div className="flex gap-2 items-center bg-white rounded-full border border-stone-300 px-5 py-2 max-w-fit">
          <div aria-hidden className="bg-green-600 size-2 rounded-full"></div>

          <p className="text-sm">Egyptian kitchen &middot; Zamalek, Cairo</p>
        </div>

        <h1 className="font-serif text-5xl lg:max-w-3/5">
          <span className="text-slate-900">The tray the whole table </span>
          <span className="text-amber-600 italic">eats from.</span>
        </h1>

        <p className="text-stone-600 lg:max-w-5/6 text-center lg:text-left">
          A small Egyptian kitchen cooking twenty dishes the way they are made at home. No plates, no portions. One big round tray, and everyone reaching in.
        </p>

        <div className="flex items-center justify-center lg:justify-normal gap-5 flex-wrap">
          <NavLink to='/menu' className='bg-slate-900 text-white px-5 py-1.5 rounded-full flex justify-between items-center gap-2 transition-transform scale-100 duration-300 hover:scale-110'>
            <span className="inline-flex items-center justify-center">See the menu</span>
          </NavLink>

          <NavLink to='/about' className="text-slate-900 bg-white px-5 py-1.5 rounded-full flex justify-between items-center gap-2 transition-transform scale-100 duration-300 hover:scale-110 border border-stone-300">Our story</NavLink>
        </div>

        <div className="flex divide-x divide-solid divide-stone-300 mx-auto lg:mx-0 text-xs lg:text-sm">
          <div className="pr-5 lg:pr-10">
            <p className="uppercase tracking-wider text-stone-500 mb-1">open today</p>
            <p className="text-slate-900">12:00 - 23:30</p>
          </div>
          <div className="px-5 lg:px-10">
            <p className="uppercase tracking-wider text-stone-500 mb-1">dishes</p>
            <p className="text-slate-900">20 on the tray</p>
          </div>
          <div className="px-5 lg:px-10">
            <p className="uppercase tracking-wider text-stone-500 mb-1">tables</p>
            <p className="text-slate-900">Walk in</p>
          </div>
        </div>
      </div>

      {/* right side */}
      <div className="border border-amber-400 rounded-4xl p-2 relative aspect-[1.44]">
        <img src="./plates/koshari-hero.jpg" alt="koshary" className="rounded-4xl size-full object-cover"/>

        <div className="absolute top-0 right-3 rounded-full border border-stone-300 bg-white px-3 py-2 flex gap-2 text-xs">
          <img src="./star.svg" alt="" />

          <span>4.8 &middot; 1,240 reviews</span>
        </div>

        <div className="absolute -bottom-6 left-4  bg-white rounded-2xl shadow shadow-stone-500 p-3 text-xs lg:text-sm flex gap-2 w-56">
          <img src="./plates/koshary2.jpg" alt="koshary" className="size-12 rounded-xl"/>

          <div className="text-xs">
            <p className="uppercase text-amber-400">today's tray</p>
            
            <div className="flex gap-1">
              <span className="font-serif text-slate-900">Koshari</span>
              <span className="font-arabic text-stone-500" lang="ar">كشري</span>
            </div>

            <p className="text-stone-500 mt-0.5">EGP 110</p>
          </div>

        </div>
      </div>
    </Container>
  )
}