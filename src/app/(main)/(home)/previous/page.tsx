import CallList from '@/components/CallList'
import React from 'react'

const Previous = () => {
    return (
        <div className='size-full h-[calc(100vh-10rem)] flex flex-col gap-10 '>
            <h2 className='text-3xl font-bold text-white'>Previous</h2>
            <CallList type='ended' />
        </div>
    )
}

export default Previous
