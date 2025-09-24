import React from 'react'
import Navbar from '../filtercomponents/Navbar'
import { Outlet } from 'react-router-dom'

const FIlterLayout = () => {
  return (
    <div className='bg-gray-100'>
        <Navbar />
        <div>
            {<Outlet />}
        </div>
    </div>
  )
}

export default FIlterLayout