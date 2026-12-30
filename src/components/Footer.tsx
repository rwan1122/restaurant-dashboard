import { NavLink } from 'react-router';
import { Logo } from './Logo';
import { Container } from './ui/Container';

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
    <div className="bg-slate-900 py-20">
      <Container>
        <div className='grid grid-cols-1 sm:grid-cols-[2fr_1fr] lg:text-left lg:grid-cols-[1.5fr_1fr_1.5fr_1fr] gap-x-6 gap-y-10 pb-20'>
          <div className='flex flex-col gap-5'>
            <Logo bg='dark' />

            <p className='text-slate-400 text-sm'>Egyptian home cooking, served the way it should be: one big tray in the middle of the table and everyone reaching in.</p>

            <div className='flex gap-3'>
              <a href='https://www.instagram.com' target="_blank" rel="noreferrer" className='bg-zinc-600 size-10 rounded-full self-center flex justify-center items-center'>
                <img src="/instagram.svg" alt="instagram" className='size-5' />
              </a>

              <a href='https://www.facebook.com' target="_blank" rel="noreferrer" className='bg-zinc-600 size-10 rounded-full flex justify-center items-center' >
                <img src="/facebook.svg" alt="facebook" className='size-5' />
              </a>
            </div>
          </div>

          <div>
            <p className='text-slate-400 mb-4 text-xs uppercase tracking-wider'>explore</p>
            <div className=' flex flex-col gap-2'>
              {exploreLinks.map((link) => {
                return(
                  <span key={link.id}>
                    <NavLink to={`${link.path}`} className='text-slate-300 text-sm'>{link.title}</NavLink>
                  </span>
                )
              })}
            </div>
          </div>

          <div>
            <p className='text-slate-400 mb-4 text-xs uppercase tracking-wider'>visit</p>
            <div className='text-slate-300 flex flex-col gap-3 text-sm'>
              <p>14 El Bahr St, Zamalek, Cairo, Egypt</p>
              <p>Daily 12:00 - 23:30</p>
              <p>+20 100 000 0000</p>
            </div>
          </div>

          <div>
            <p className='text-slate-400 mb-4 text-xs uppercase tracking-wider'>kitchen notes</p>
            <div className='text-slate-300 flex flex-col gap-3 text-sm'>
              <p>Fresh daily</p>
              <p>Vegetarian options</p>
              <p>Prices in EGP</p>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-8" />

        <div className='flex flex-col sm:flex-row gap-4 justify-between text-slate-400 text-xs'>
          <p>&copy; 2026 Tabliya. A fictional restaurant, built as a portfolio project.</p>
          <p>Dish photos from Pexels, Pixabay and Wikimedia Commons &middot; <NavLink to="/credits" className='underline decoration-1'>photo credits</NavLink></p>
        </div>
      </Container> 
    </div>
  )
}