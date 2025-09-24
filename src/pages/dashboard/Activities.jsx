import React from 'react'
import UserActivities from './UserActivities'
import Contributors from './Contributors'


const Activities = () => {
  return (
    <div className='bg-[#081E36]  flex mt-5  w-full'>
        <UserActivities />
        <Contributors />
    </div>
  )
}

export default Activities