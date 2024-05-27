import CallList from '@/components/CallList'
import React from 'react'

const Upcoming = () => {
    return (
        <div className='size-full h-[calc(100vh-10rem)] flex flex-col gap-10 '>
            <h2 className='text-3xl font-bold text-white'>Upcoming</h2>
            <CallList type='upcoming' />
        </div>
    )
}

export default Upcoming
