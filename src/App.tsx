import { SummaryCard } from './components/SummaryCard';
import { orders } from './orders';
import type { Order } from './orders';
import './App.css'

function App() {
  const preparingOrders = orders.filter((order) => order.status === 'Preparing');
  const servedOrders = orders.filter((order) => order.status === 'Served');

  const totalRevnue = orders.reduce(getSum, 0)

  function getSum(sum: number, order:Order) {
    return sum + Math.round(order.total);
  }


  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-5'>
      <SummaryCard label={'Total orders'} value={`${orders.length}`} note={`cancelled ${orders.filter(order => order.status === 'Cancelled').length}`} tone='positive'/>
      <SummaryCard label={'In progress'} value={`${[...preparingOrders, ...servedOrders].length}`} note={`${preparingOrders.length} preparing . ${servedOrders.length} served`}/>
      <SummaryCard label={'Revenue today'} value={`EGP ${totalRevnue}`} note={`average EGP ${Math.round(totalRevnue/orders.length)} per order`} tone='positive'/>
    </div>
  )
}

export default App
