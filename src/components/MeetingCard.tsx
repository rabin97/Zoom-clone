"use client";
import Image from 'next/image';
import React from 'react'


interface HomeCardProps {
    className?: string;
    // img: string;
    // title: string;
    // description: string;
    handleClick?: () => void;
}


const MeetingCard: React.FC<HomeCardProps> = ({
    handleClick
}) => {
    return (
        <div
            className='bg-orange-1 px-4 py-6 flex flex-col justify-between w-full xl:max-w-[270px] min-h-[260px] rounded-[14px] cursor-pointer'
            onClick={handleClick}
        >
            <div className='glass-effect size-12 rounded-[10px] flex items-center justify-center'>
                <Image
                    src={'/icons/add-meeting.svg'}
                    alt='meeting'
                    width={27}
                    height={27}
                />
            </div>
            <div className='flex flex-col gap-2'>
                <h1 className='text-2xl font-semibold capitalize'>New Meeting</h1>
                <p className='text-lg font-normal'>start an instant meeting</p>

            </div>
        </div>
    )
}

export default MeetingCard
