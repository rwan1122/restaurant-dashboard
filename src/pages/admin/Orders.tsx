import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { SummaryCard } from '../../components/SummaryCard';
import { orders, type Order } from '../../orders';



export function Orders(){
  const [searchOrder, setSearchOrder] = useState('');

  const {openSidebar} = useOutletContext<{openSidebar: () => void}>();

  const preparingOrders = orders.filter((order) => order.status === 'Preparing');
  const servedOrders = orders.filter((order) => order.status === 'Served');

  const notCancelledOrders = orders.filter((order) => order.status !== 'Cancelled')
  const totalRevenue = notCancelledOrders.reduce(getSum, 0)

  function getSum(sum: number, order:Order) {
    return sum + Math.round(order.total);
  }

  function getTodayDate(){
    const date = new Date();
    const weekday = date.toLocaleDateString('en-GB', {weekday: 'long'});
    const rest = date.toLocaleDateString('en-GB', {day: 'numeric', month:'long'});

    const todayDate = `${weekday}, ${rest}`;
    return(todayDate);
  }

  function getStatusStyle(status: Order["status"]){
    if(status === 'Preparing'){
      return(`bg-amber-100 text-amber-800`)
    }else if(status === 'Served'){
      return(`bg-blue-100 text-blue-800`)
    }else if(status === "Delivered"){
      return(`bg-green-100 text-green-800`)
    }else{
      return(`bg-red-100 text-red-800`)
    }
  }

  const filteredOrders = searchOrder === ''? [...orders] : orders.filter((order) => {
    return(order.customer.toLocaleLowerCase().includes(searchOrder.toLocaleLowerCase()) || order.id.includes(searchOrder))
  });

  return (
    <div >
      {/* dashboard header */}
        <div className="bg-white px-5 py-3 sticky top-0 z-10 border-b border-stone-200 flex flex-col md:flex-row gap-5 justify-between items-start md:items-center">
          <div className="flex justify-between w-full md:w-auto items-center ">
            <div className="flex flex-col gap-y-1">
              <h1 className="font-serif text-2xl text-slate-900">Orders</h1>

              <div className="text-slate-700 text-xs">
                <span>{getTodayDate()} </span>
                &middot;
                <span> {orders.length} orders today</span>
              </div>
            </div>

            <button className="md:hidden border border-stone-200 rounded-xl p-2" aria-label="Open sidebar" onClick={() => {openSidebar()}}>
              <img src="/bars-solid-full.svg" alt="" className="size-6"/>
            </button>
          </div>
        
          <div className='border border-stone-200 rounded-lg flex gap-2 px-3 py-2 w-full md:w-80'>
            <img src="magnifying-glass-solid-full.svg" alt="" />

            <input type="text" name="order-name" aria-label='search orders' id="searchOrder" value={searchOrder} placeholder='Search orders' className="text-sm outline-none flex-1" onChange={(event) => {
              setSearchOrder(event.target.value)
            }}/>
          </div>
        </div>
  

      {/* dashboard data cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-5'>
        <SummaryCard label={'Total orders'} value={`${orders.length}`} note={`cancelled ${orders.filter(order => order.status === 'Cancelled').length}`} tone='positive'/>

        <SummaryCard label={'In progress'} value={`${[...preparingOrders, ...servedOrders].length}`} note={`${preparingOrders.length} preparing . ${servedOrders.length} served`}/>

        <SummaryCard label={'Revenue today'} value={`EGP ${totalRevenue}`} note={`average EGP ${Math.round(totalRevenue/notCancelledOrders.length)} per order`} tone='positive'/>
      </div>

      {/* dashboard recent orders */}
      <div className="bg-white rounded-xl m-5">
        <h2 className="text-slate-900 p-5">Recent orders</h2>

        <div className="overflow-x-auto">
          <table className="table-auto border-y border-stone-200 min-w-150 w-full whitespace-nowrap">
            <thead className="">
              <tr className="border-b-2 border-stone-200">
                <th className="uppercase text-sm text-slate-500 py-2 px-3 md:px-5 text-left" scope='col'>order</th>
                <th className="uppercase text-sm text-slate-500 py-2 px-3 md:px-5 text-left" scope='col'>customer</th>
                <th className="uppercase text-sm text-slate-500 py-2 px-3 md:px-5 text-left" scope='col'>time</th>
                <th className="uppercase text-sm text-slate-500 py-2 px-3 md:px-5 text-left" scope='col'>status</th>
                <th className="uppercase text-sm text-slate-500 py-2 text-right px-3 md:px-5" scope='col'>total</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length !== 0?
              filteredOrders.map((order) => {
                return(
                  <tr key={order.id} className="border-t border-stone-200">
                    <td className="py-3 px-3 md:px-5">{order.id}</td>
                    <td className="py-3 px-3 md:px-5 text-slate-900">{order.customer}</td>
                    <td className="py-3 px-3 md:px-5 text-slate-500">{order.time}</td>
                    <td className="py-3 px-3 md:px-5">
                      <span className={`${getStatusStyle(order.status)} px-4 py-1 rounded-full`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 md:px-5 text-slate-900 text-right">EGP {order.total}</td>
                  </tr>
                )
              }) :
              <tr>
                <td className="text-center py-5 text-slate-900" colSpan={5}>No order matches this search</td>
              </tr>
              
              }
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  )
}

