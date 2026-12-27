import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import { Logo } from './Logo';
import { Container } from "./ui/Container";

export type navLinksType = {
  id: string
  path: string
  title: string
}

export const navLinks: navLinksType[] = [
  {
    id: 'l-1',
    path: '/',
    title: 'Home'
  },
  {
    id: 'l-2',
    path: '/menu',
    title: 'Menu'
  },
  {
    id: 'l-3',
    path: '/about',
    title: 'About'
  },
]

const navLinkClass = ({isActive}: {isActive: boolean}) => 
  `px-3 py-1 rounded-full ${isActive? 'bg-white border border-stone-200 text-slate-900 font-medium' : 'text-slate-600'}`



export function Header(){
  const [isOpen, setIsOpen] = useState(false); 

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen);

    return() => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [isOpen])

  return(
    <div className="bg-cream sticky top-0 z-50">
      <Container addStyles="flex items-center justify-between py-2">
        {/* left side */}
        <div className="flex items-center gap-10">
          {/* logo */}
          <Logo />

          {/* links */}
          <nav className="hidden lg:flex gap-4">
            {navLinks.map((navLink) => {
              return(
                <NavLink key={navLink.id} to={navLink.path} className={navLinkClass}>{navLink.title}</NavLink>
              )
            })}
          </nav>
        </div>

        {/* right side */}
        <div>
          <nav className="hidden lg:flex gap-10 items-center">
            <NavLink to='/admin' className='flex justify-between gap-1'>
              <img src="lock-solid-full.svg" alt="" />
              <span className="text-slate-600">Staff</span>
            </NavLink>

            <NavLink to='/menu' className='bg-slate-900 text-white px-5 py-1.5 rounded-full flex justify-between items-center gap-2 transition-transform scale-100 duration-300 hover:scale-110'>
              <span className="inline-flex items-center justify-center">See the menu</span>
              <img src="./arrow-right-long-solid-full.svg" alt="" />
            </NavLink>
          </nav>
        </div>

        <button className="lg:hidden cursor-pointer border border-stone-200 rounded-xl p-2" aria-label="Open menu" aria-expanded={isOpen} onClick={() => {setIsOpen(true)}}>
          <img src="./bars-solid-full.svg" alt="" className="size-6"/>
        </button>

        {/* overlay */}
        {isOpen && 
          <div className="bg-cream fixed inset-0 z-100 py-2">
            <div className="flex justify-between items-center px-5">
              <Logo />
              <button aria-label="Close menu" className="lg:hidden cursor-pointer border border-stone-200 rounded-xl p-2" onClick={() => {setIsOpen(false)}}>
                <img src="./xmark-solid-full.svg" alt="" className="size-6"/>
              </button>
            </div>

            <nav className="flex flex-col gap-3 divide-y-1 divide-solid divide-stone-200 my-3 px-5">
              {navLinks.map((link) => {
                return(
                  <span key={link.id} className="text-3xl font-serif text-slate-900 py-4">
                    <NavLink to={link.path} onClick={() => {setIsOpen(false)}}>
                        {link.title}
                      </NavLink>
                  </span>
                )
              })}
            </nav>

            <hr className="mx-5 mb-6 border-stone-200"/>

            <div className="px-5">
              <nav className="items-center max-w-60 mx-auto">
                <NavLink to='/menu' className="bg-slate-900 px-5 py-2 rounded-full block text-center text-white transition-transform scale-100 duration-300 hover:scale-110 my-2" onClick={() => {setIsOpen(false)}}>
                  See the menu
                </NavLink>

                <NavLink to='/admin' className="flex justify-center gap-1 bg-white px-5 py-2 border border-stone-200 rounded-full transition-transform scale-100 duration-300 hover:scale-110 my-2" onClick={() => {setIsOpen(false)}}>
                  <img src="lock-solid-full.svg" alt="" />
                  <span className="text-slate-900">Staff login</span>
                </NavLink>
              </nav>
            </div>

            <hr className="mx-5 my-6 border-stone-200"/>

            <div className="mx-5 flex flex-col gap-3">
              <div className="flex gap-3 items-center">
                <img src="./location-dot-solid-full.svg" alt="" className="size-4"/>
                <span className="text-stone-500 text-xs">14 El Bahr St, Zamalek, Cairo</span>
              </div>
              <div className="flex gap-3">
                <img src="./clock-solid-full.svg" alt="" className="size-4" />
                <span className="text-stone-500 text-xs">Open daily 12:00 - 23:30</span>
              </div>
              <div className="flex gap-3">
                <img src="./phone-solid-full.svg" alt="" className="size-4" />
                <span className="text-stone-500 text-xs">+20 100 000 0000</span>
              </div>
            </div>

            <div className='flex gap-3 my-6 mx-5'>
              <a href='https://www.instagram.com' target="_blank" rel="noreferrer" className="bg-slate-900 size-10 rounded-full self-center flex justify-center items-center">
                <img src="/instagram.svg" alt="instagram" className='size-5' />
              </a>

              <a href='https://www.facebook.com' target="_blank" rel="noreferrer" className="bg-slate-900 size-10 rounded-full flex justify-center items-center" >
                <img src="/facebook.svg" alt="facebook" className='size-5' />
              </a>
            </div>
          </div>
        }
      </Container>
    </div>
  )
}