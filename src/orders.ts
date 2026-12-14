export type Order = {
  id: string
  customer: string
  time: string
  status: 'Preparing' | 'Served' | 'Delivered' | 'Cancelled'
  total: number
}

export const orders: Order[] = [
  {
    id: '#1042',
    customer: 'Mariam Adel',
    time: '7:42 PM', 
    status: 'Preparing', 
    total: 340
  },
  {
    id: '#1043',
    customer: 'Ahmed Ali',
    time: '9:36 AM',
    status: 'Served',
    total: 520
  },
  {
    id: '#1044',
    customer: 'Elham Mohammed',
    time: '3:14 PM',
    status: 'Delivered',
    total: 160
  },
  {
    id: '#1045',
    customer: 'Hassan Kamel',
    time: '1:50 PM',
    status: 'Cancelled',
    total: 410
  },
  {
    id: '#1046',
    customer: 'Dina Mohsen',
    time: '11:12 AM',
    status: 'Served',
    total: 370
  },
]