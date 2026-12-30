import { NavLink } from "react-router"

export function Logo({bg = 'light'}: {bg?: 'dark' | 'light'}){
  return(
    <NavLink to='/'>
      <div className="flex gap-1.5 items-center font-bold px-3 py-2">
        <div className='bg-amber-400 rounded-lg px-3 py-1 text-slate-900 font-serif'>T</div>
        <div className="flex flex-col">
          <p className={`tracking-wider self-start font-serif ${bg === 'dark'? 'text-white':'text-slate-900'}`}>Tabliya</p>
          <p className="text-xs text-slate-500 self-end font-arabic" lang="ar">طبلية</p>
        </div>
      </div>
    </NavLink>
  )
}