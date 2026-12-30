import { Routes, Route } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { About } from './pages/About';
import { Menu } from './pages/Menu';
import { Credits } from './pages/Credits';
import './App.css';
import { NotFound } from './pages/NotFound';


function App() {
  return(
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/credits' element={<Credits />} />
        <Route path='/notfound' element={<NotFound />}/>
      </Route>
      
      <Route path='/admin' element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

export default App
