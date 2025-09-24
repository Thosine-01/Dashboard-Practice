import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center bg-fuchsia-300'>
        <h2 className='mb-5'>This is the home page</h2>
        <Link to='/dashboard'><button className='mb-10'>kindly Visit the Dashboard</button></Link>
        <Link to='/filter'><button>kindly Visit the Data Filter Exercise</button></Link>
    </div>
  )
}

export default Home