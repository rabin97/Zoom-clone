"use client";
import { cn } from '@/lib/utils'
import { CallControls, CallParticipantsList, PaginatedGridLayout, SpeakerLayout } from '@stream-io/video-react-sdk';
import React, { useState } from 'react'


type CallLayoutType = 'grid' | 'speaker-left' | 'speaker-right';



const MeetingRoom = () => {

    const [layout, setLayout] = useState<CallLayoutType>('speaker-left');
    const [showParticipants, setShowParticipants] = useState(false)


    const CallLayout = () => {
        switch (layout) {
            case 'grid':
                return <PaginatedGridLayout />;
            case 'speaker-right':
                return <SpeakerLayout participantsBarPosition="left" />;
            default:
                return <SpeakerLayout participantsBarPosition="right" />;
        }
    };


    return (
        <section className='relative h-screen w-full pb-[6%] overflow-hidden text-white'>
            <div className='relative flex size-full  items-center justify-center'>
                <div className='flex size-full max-w-[1000px] items-center'>
                    <CallLayout />
                </div>
                <div className={cn('h-[calc(100vh-86px)] hidden ml-2', {
                    "show-block": showParticipants
                })}>
                    <CallParticipantsList onClose={() => setShowParticipants(false)} />
                </div>
            </div>
            <div className='flex bottom-0  w-full gap-5 items-center justify-center'>
                Hell
                <CallControls />
            </div>
        </section>
    )
}

export default MeetingRoom
