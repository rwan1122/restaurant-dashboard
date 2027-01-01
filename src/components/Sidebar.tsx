import { useState } from 'react';
import { Logo } from './Logo';


type SidebarLinksType = {
  id: string
  label: string
};

const sidebarLinks: SidebarLinksType[] = [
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

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void
}

export function Sidebar({isOpen, onClose}: SidebarProps){
  const [activeLink, setActiveLink] = useState('#01');

  return(
    <>
      
      <div className={`bg-slate-900 text-slate-300 shrink-0 w-56 left-0 z-40 ${isOpen? 'translate-x-0' : "-translate-x-full"} md:translate-x-0 fixed inset-y-0 md:sticky md:top-0 md:h-screen transition-transform duration-300 `}>
        <Logo bg='dark' />

        <hr className='border-stone-200 w-full my-2'/>

        <nav className='px-2'>
          {sidebarLinks.map((link) => {
            return(
              <button type='button' 
              key={link.id} 
              className={`text-left w-full flex gap-1 items-center px-3 py-2 cursor-pointer rounded-lg ${link.id === activeLink? 'bg-gray-700':''}`} 
              onClick={() => {setActiveLink(link.id); onClose();}}>
                {link.id === activeLink && <span className='bg-yellow-400 size-1.5 rounded-full'></span>}
        
                <div className='mx-2'>
                  {link.label}
                </div>
              </button>
            )
          })}
        </nav>

      </div>
    </>
  )
}