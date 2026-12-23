import { NavLink } from 'react-router';
import { Logo } from './Logo';

import { navLinks, type navLinksType } from './Header';

const exploreLinks: navLinksType[] = [
  ...navLinks,
  {
    id: 'l-4',
    path: '/admin',
    title: 'Staff dashboard'
  }
]

export function Footer(){
  return(
    <div className='bg-slate-900 py-20'>
      <div className='max-w-6xl m-auto'>
        <div className='grid grid-cols-[1.5fr_1fr_1.5fr_1fr] gap-6 pb-20'>
          <div className='flex flex-col gap-5'>
            <Logo bg='dark' />

            <p className='text-stone-400 text-sm'>Egyptian home cooking, served the way it should be: one big tray in the middle of the table and everyone reaching in.</p>

            <div className='flex gap-3'>
              <a href='https://www.instagram.com' className='bg-zinc-600 size-10 rounded-full self-center flex justify-center items-center'>
                <img src="/instagram.svg" alt="instagram" className='size-5' />
              </a>

              <a href='https://www.facebook.com' className='bg-zinc-600 size-10 rounded-full flex justify-center items-center' >
                <img src="/facebook.svg" alt="facebook" className='size-5' />
              </a>
            </div>
          </div>

          <div>
            <p className='text-stone-400 mb-4 text-xs uppercase tracking-wider'>explore</p>
            <div className=' flex flex-col gap-3'>
              {exploreLinks.map((link) => {
                return(
                  <span>
                    <NavLink key={link.id} to={`${link.path}`} className='text-white text-sm'>{link.title}</NavLink>
                  </span>
                )
              })}
            </div>
          </div>

          <div>
            <p className='text-stone-400 mb-4 text-xs uppercase tracking-wider'>visit</p>
            <div className='text-stone-500 flex flex-col gap-3 text-sm'>
              <p>14 El Bahr St, Zamalek, Cairo, Egypt</p>
              <p>Daily 12:00 - 23:30</p>
              <p>+20 100 000 0000</p>
            </div>
          </div>

          <div>
            <p className='text-stone-400 mb-4 text-xs uppercase tracking-wider'>kitchen notes</p>
            <div className='text-stone-500 flex flex-col gap-3 text-sm'>
              <p>Fresh daily</p>
              <p>Vegetarian options</p>
              <p>Prices in EGP</p>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-8" />

        <div className='flex justify-between'>
          <p className='text-stone-400 text-xs'>&copy; 2026 Tablya. A fictional restaurant, built as a portfolio project.</p>
          <p className='text-stone-400 text-xs'>Dish photos from Wikimedia Commons &middot; <a href="https://commons.wikimedia.org/wiki/Main_Page" className='underline decoration-1'>photo credits</a></p>
        </div>
      </div>
    </div>
  )
}