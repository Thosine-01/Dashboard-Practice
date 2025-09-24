import React from 'react'
import AccountCard from '../components/AccountCard'
import NotificationCard from '../components/NotificationCard'

const sidebar2 = () => {
  return (
    <div className='w-full pb-12  pt-12 h-screen '>
        <AccountCard />
        <div className='pb-30'>
          <NotificationCard />
        </div>

    </div>
  )
}

export default sidebar2