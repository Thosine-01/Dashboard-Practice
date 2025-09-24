import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
        <div className='w-full h-screen flex flex-col items-center justify-center bg-fuchsia-300'>
            <h2 className='mb-5'>This is the About page</h2>
            <Link to='/dashboard'><button>kindly Visit the Dashboard</button></Link>
        </div>
    </div>
  )
}

export default About