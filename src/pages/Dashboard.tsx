import { SummaryCard } from '../components/SummaryCard';
import { orders } from '../orders';
import type { Order } from '../orders';
import { Container } from '../components/ui/Container';


export function Dashboard(){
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

  return (
    <div className=''>
      <div className='bg-white px-5 py-3 flex justify-between items-center'>
        <div className="flex flex-col gap-y-1">
          <h2 className="font-serif text-2xl text-slate-900">Orders</h2>

          <div className="text-slate-700 text-xs">
            <span>{getTodayDate()} </span>
            &middot;
            <span> {orders.length} orders today</span>
          </div>
        </div>

        <div className="flex gap-2">
          <div className='border border-stone-200 rounded-lg flex gap-2 px-3 py-2'>
            <button aria-label='search orders'>
              <img src="magnifying-glass-solid-full.svg" alt="" />
            </button>

            <input type="text" name="order-name" id="searchOrder" placeholder='Search orders' className="text-sm outline-none"/>
          </div>

          <div className='rounded-full bg-gray-200 size-10'></div>

        </div>
      </div>

      <div className=''>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-5'>
          <SummaryCard label={'Total orders'} value={`${orders.length}`} note={`cancelled ${orders.filter(order => order.status === 'Cancelled').length}`} tone='positive'/>

          <SummaryCard label={'In progress'} value={`${[...preparingOrders, ...servedOrders].length}`} note={`${preparingOrders.length} preparing . ${servedOrders.length} served`}/>

          <SummaryCard label={'Revenue today'} value={`EGP ${totalRevenue}`} note={`average EGP ${Math.round(totalRevenue/notCancelledOrders.length)} per order`} tone='positive'/>
        </div>
      </div>
    </div>
  )
}

