"use client";
import MeetingRoom from '@/components/MeetingRoom';
import MeetingSetUp from '@/components/MeetingSetUp';
import { useGetCallById } from '@/hooks/useGetCallById';
import { StreamCall, StreamTheme } from '@stream-io/video-react-sdk';
import React, { useState } from 'react'

const Meeting = ({ params }: { params: { id: string } }) => {

    const { call, error, isCallLOading } = useGetCallById(params.id);
    console.log("🚀 ~ Meeting ~ call:", call)
    // console.log("🚀 ~ Meeting ~ error:", error)
    const [isSetUpComplete, setIsSetUpComplete] = useState<boolean>(false)

    if (isCallLOading) return <div>Loading...</div>
    if (!call) return <div>{error} Call ended</div>

    return (
        <main className='h-screen w-full'>
            <StreamCall call={call}>
                <StreamTheme>
                    {
                        !isSetUpComplete ? (
                            <MeetingSetUp setIsSetUpComplete={setIsSetUpComplete} />
                        ) : (
                            <MeetingRoom />
                        )
                    }

                </StreamTheme>
            </StreamCall>
        </main>
    )
}

export default Meeting
