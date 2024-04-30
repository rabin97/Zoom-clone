"use client";
import { cn } from '@/lib/utils'
import { CallControls, CallParticipantsList, PaginatedGridLayout, SpeakerLayout, useCall, useCallStateHooks } from '@stream-io/video-react-sdk';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react'


type CallLayoutType = 'grid' | 'speaker-left' | 'speaker-right';



const MeetingRoom = () => {
    const router = useRouter()

    const [layout, setLayout] = useState<CallLayoutType>('speaker-left');
    const [showParticipants, setShowParticipants] = useState(false)
    const call = useCall();


    const CallLayout = () => {
        switch (layout) {
            case 'speaker-left':
                return <SpeakerLayout participantsBarPosition="right" />;
            case 'speaker-right':
                return <SpeakerLayout participantsBarPosition="left" />;
            default:
                return <PaginatedGridLayout />;
        }
    };
    const { useCallCallingState, useParticipants } = useCallStateHooks();
    const callingState = useCallCallingState();
    console.log("🚀 ~ MeetingRoom ~ callingState:", callingState)

    useEffect(() => {

        if (callingState === 'left') {

            router.push('/')
        }

    }, [callingState])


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
