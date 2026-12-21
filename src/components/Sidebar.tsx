import { useState } from 'react';


type sidebarLinksType = {
  id: string
  label: string
};

const sidebarLinks: sidebarLinksType[] = [
    { id: '#01',
      label: 'Orders'
    }, 
    {
      id: '#02',
      label: 'Dashboard'
    }, 
    {
      id: '#03',
      label: 'Menu'
    }, 
    {
      id: '#04',
      label: 'Tables'
    }, 
    {
      id: '#05',
      label: 'Reports'
    }, 
    {
      id: '#06',
      label: 'Settings'
    }
  ]


export function Sidebar(){
  const [activeLink, setActiveLink] = useState('#01');

  return(
    <div className='bg-slate-900 text-slate-300 shrink-0 w-56 h-screen'>
        <div className='px-3 py-2 my-2 flex gap-1.5 items-center font-bold'>
          <div className='bg-amber-400 rounded-lg px-3 py-1 text-slate-900 cursor-pointer '>T</div>
          <span className='text-white tracking-wider'>Tablaya</span>
        </div>

        <hr className='border-stone-200 w-full h-px my-2'/>

        <nav className='px-2'>
          {sidebarLinks.map((link) => {
            return(
              <button type='button' 
              key={link.id} 
              className={`text-left w-full flex gap-1 items-center px-3 py-2 cursor-pointer rounded-lg ${link.id === activeLink? 'bg-gray-700':''}`} 
              onClick={() => {setActiveLink(link.id)}}>
                {link.id === activeLink && <span className='bg-yellow-400 size-1.5 rounded-full'></span>}
        
                <div className='mx-2'>
                  {link.label}
                </div>
              </button>
            )
          })}
        </nav>

      </div>
  )
}