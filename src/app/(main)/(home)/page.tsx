"use client"
import MeetingLists from '@/components/MeetingLists';
import { useTime } from '@/hooks/UseTime';
import React, { } from 'react'

const Home = () => {


    const { currentTime } = useTime()
    const time = currentTime.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit', hour12: true });
    const date = currentTime.toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });




    return (
        <section className='size-full flex flex-col gap-10 text-white '>
            <div className='h-[300px] w-full rounded-[20px] bg-hero bg-cover'>
                <div className='h-full flex flex-col justify-between max-md:px-5 max-md:py-8 lg:p-11'>
                    <h2 className='w-fit px-2 capitalize glass-effect max-w-[270px] py-2 rounded text-center text-base font-normal'>
                        Uplcoming meeting at 10:00 AM
                    </h2>
                    <div className='flex flex-col gap-2'>
                        <h1 className='text-4xl font-extrabold lg:text-7xl'>{time}</h1>
                        <p className='text-lg font-medium text-sky-1 lg:text-2xl' > {date}</p>
                    </div>
                </div>
            </div>
            <MeetingLists />
        </section>
    )
}

export default Home
