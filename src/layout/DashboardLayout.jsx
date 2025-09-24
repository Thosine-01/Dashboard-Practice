import React, { Children } from 'react'
import Sidebar from './sidebar'
import DashboardNavbar from './DashboardNavbar'
import { Outlet } from 'react-router-dom'
import Sidebar2 from './Sidebar2'
//import DashboardNavbar from './DashboardNavbar'

const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-amber-600 font-albertSans">

      {/*left sidebar*/}
      <aside className='w-[18%] bg-[#081E36] border-r border-[#F5F5F50D] overflow-y-auto'><Sidebar /></aside>

      <main className='w-full'>
        <header className='w-full h-14 bg-cyan-800 border-b border-gray-200'>
          <div><DashboardNavbar /></div>
        </header>
 
        <div className='flex flex-grow '>
          <section className='flex-1 bg-pink-900 overflow-y-auto p-4 scrollbar-hide'>
            {<Outlet />}
          </section>
          <aside className='w-[25%] bg-emerald-800 overflow-y-auto scrollbar-hide'>
            <Sidebar2/>
          </aside>
        </div>
      </main>
      

    </div>
  )
}

export default DashboardLayout