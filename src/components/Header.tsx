import { NavLink } from "react-router";

type navLinksType = {
  id: string
  path: string
  title: string
}

const navLinks: navLinksType[] = [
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
  return(
    <div className="bg-cream sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-6xl m-auto py-2">
        {/* left side */}
        <div className="flex items-center gap-10">
          {/* logo */}
          <div className='px-3 py-2 flex gap-1.5 items-center font-bold'>
            <div className='bg-amber-400 rounded-lg px-3 py-1 text-slate-900 cursor-pointer '>T</div>
            <span className='text-slate-900 tracking-wider'>Tablaya</span>
          </div>

          {/* links */}
          <nav className="flex gap-4">
            {navLinks.map((navLink) => {
              return(
                <NavLink key={navLink.id} to={navLink.path} className={navLinkClass}>{navLink.title}</NavLink>
              )
            })}
          </nav>
        </div>

        {/* right side */}
        <div>
          <nav className="flex gap-10 items-center">
            <NavLink to='/admin' className='flex justify-between gap-1'>
              <img src="lock-solid-full.svg" alt="" />
              <span className="text-slate-600">Staff</span>
            </NavLink>

            <NavLink to='/menu' className='bg-slate-900 text-white px-5 py-1.5 rounded-full flex justify-between items-center gap-2'>
              <span className="inline-flex items-center justify-center">See the menu</span>
              <img src="arrow-right-long-solid-full.svg" alt="arrow" />
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  )
}