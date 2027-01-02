import { Routes, Route } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/Home';
import { Orders } from './pages/admin/Orders';
import { About } from './pages/About';
import { Menu } from './pages/Menu';
import { Credits } from './pages/Credits';
import { NotFound } from './pages/NotFound';
import { Dashboard } from './pages/admin/Dashboard';
import { AdminMenu } from './pages/admin/AdminMenu';
import { Tables } from './pages/admin/Tables';
import { Reports } from './pages/admin/Reports';
import { Settings } from './pages/admin/Settings';
import './App.css';


function App() {
  return(
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/credits' element={<Credits />} />
        <Route path='*' element={<NotFound />}/>
      </Route>
      
      <Route path='/admin' element={<AdminLayout />}>
        <Route index element={<Orders />} />
        <Route path='dashboard' element={<Dashboard />} />
        <Route path='menu' element={<AdminMenu />} />
        <Route path='tables' element={<Tables />} />
        <Route path='reports' element={<Reports />} />
        <Route path='settings' element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
