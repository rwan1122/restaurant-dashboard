import { useState } from 'react';
import { SummaryCard } from './components/SummaryCard';
import { orders } from './orders';
import type { Order } from './orders';
import './App.css';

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


function App() {
  const [activeLink, setActiveLink] = useState('#01');

  const preparingOrders = orders.filter((order) => order.status === 'Preparing');
  const servedOrders = orders.filter((order) => order.status === 'Served');

  const totalRevenue = orders.reduce(getSum, 0)

  function getSum(sum: number, order:Order) {
    return sum + Math.round(order.total);
  }

  return (
    <div className='flex'>
      {/* side bar */}
      <div className='bg-slate-900 text-slate-300 shrink-0 w-56 h-screen'>
        <div className='px-3 py-2 my-2 flex gap-1.5 items-center font-bold'>
          <div className='bg-yellow-400 rounded-md px-3 py-1 text-black cursor-pointer '>T</div>
          <span className='text-white tracking-wider'>Tablaya</span>
        </div>

        <hr className='border-gray-700 w-full h-px my-2'/>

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

      <div className='flex-1'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-5'>
          <SummaryCard label={'Total orders'} value={`${orders.length}`} note={`cancelled ${orders.filter(order => order.status === 'Cancelled').length}`} tone='positive'/>

          <SummaryCard label={'In progress'} value={`${[...preparingOrders, ...servedOrders].length}`} note={`${preparingOrders.length} preparing . ${servedOrders.length} served`}/>

          <SummaryCard label={'Revenue today'} value={`EGP ${totalRevenue}`} note={`average EGP ${Math.round(totalRevenue/orders.length)} per order`} tone='positive'/>
        </div>
      </div>
    </div>
  )
}

export default App
