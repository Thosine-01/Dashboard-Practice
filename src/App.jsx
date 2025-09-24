import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import DashboardLayout from './layout/DashboardLayout'
import Home from './pages/Home'
import Dashboard from './pages/dashboard/Dashboard'
import FilterLayout from './layout/FIlterLayout'
import Hero from './filtercomponents/Hero'

function App() {


  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />}/>
        
        <Route path='/dashboard' element={<DashboardLayout />} >
          <Route index element={<Dashboard />} />
        </Route>

        <Route path='/filter' element={<FilterLayout />}>
            <Route index element={<Hero />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
