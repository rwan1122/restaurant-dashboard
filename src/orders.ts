export type Order = {
  id: string
  customer: string
  time: string
  status: 'Preparing' | 'Served' | 'Delivered' | 'Cancelled'
  total: number
}

export const orders: Order[] = [
  {
    id: '#1059',
    customer: 'Dina Mohsen',
    time: '11:12 PM',
    status: 'Served',
    total: 370
  },
  {
    id: '#1058',
    customer: 'Salma Fathy',
    time: '11:05 PM',
    status: 'Preparing',
    total: 430
  },
  {
    id: '#1057',
    customer: 'Karim Adel',
    time: '10:48 PM',
    status: 'Preparing',
    total: 275
  },
  {
    id: '#1056',
    customer: 'Youssef Ibrahim',
    time: '10:31 PM',
    status: 'Served',
    total: 610
  },
  {
    id: '#1055',
    customer: 'Nour Hassan',
    time: '10:12 PM',
    status: 'Preparing',
    total: 380
  },
  {
    id: '#1054',
    customer: 'Amr Saeed',
    time: '9:57 PM',
    status: 'Served',
    total: 495
  },
  {
    id: '#1053',
    customer: 'Hana Mahmoud',
    time: '9:33 PM',
    status: 'Delivered',
    total: 220
  },
  {
    id: '#1052',
    customer: 'Tarek Fouad',
    time: '9:05 PM',
    status: 'Delivered',
    total: 715
  },
  {
    id: '#1051',
    customer: 'Menna Ashraf',
    time: '8:41 PM',
    status: 'Delivered',
    total: 340
  },
  {
    id: '#1050',
    customer: 'Omar Khaled',
    time: '8:12 PM',
    status: 'Cancelled',
    total: 260
  },
  {
    id: '#1049',
    customer: 'Mariam Adel',
    time: '7:42 PM',
    status: 'Preparing',
    total: 340
  },
  {
    id: '#1048',
    customer: 'Aya Gamal',
    time: '7:26 PM',
    status: 'Delivered',
    total: 180
  },
  {
    id: '#1047',
    customer: 'Sherif Nabil',
    time: '6:55 PM',
    status: 'Delivered',
    total: 545
  },
  {
    id: '#1046',
    customer: 'Rana Magdy',
    time: '6:20 PM',
    status: 'Delivered',
    total: 310
  },
  {
    id: '#1045',
    customer: 'Mahmoud Ezzat',
    time: '5:44 PM',
    status: 'Delivered',
    total: 420
  },
  {
    id: '#1044',
    customer: 'Farida Samir',
    time: '4:30 PM',
    status: 'Delivered',
    total: 165
  },
  {
    id: '#1043',
    customer: 'Elham Mohammed',
    time: '3:14 PM',
    status: 'Delivered',
    total: 160
  },
  {
    id: '#1042',
    customer: 'Hassan Kamel',
    time: '1:50 PM',
    status: 'Cancelled',
    total: 410
  },
  {
    id: '#1041',
    customer: 'Ahmed Ali',
    time: '1:36 PM',
    status: 'Served',
    total: 520
  },
  {
    id: '#1040',
    customer: 'Bassem Wagih',
    time: '12:10 PM',
    status: 'Delivered',
    total: 590
  },
]