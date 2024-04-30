"use client";
import { DeviceSettings, useCall, VideoPreview } from '@stream-io/video-react-sdk'
import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'

const MeetingSetUp = ({ setIsSetUpComplete }: { setIsSetUpComplete: (value: boolean) => void }) => {
    const [isMicCamToggle, setIsMicCamToggle] = useState<boolean>(false)
    const call = useCall()

    // useEffect(() => {
    // if (!call) return;

    //     const toggleCameraMic = () => {
    //         if (isMicCamToggle) {
    //             call.camera.disable();
    //             call.microphone.disable();
    //         } else {
    //             call.camera.enable();
    //             call.microphone.enable();
    //         }
    //     };

    //     toggleCameraMic();

    //     return () => {
    //         // Clean-up function to disable camera and microphone when component unmounts
    //         call.camera.disable();
    //         call.microphone.disable();
    //     };
    // }, [isMicCamToggle, call]);

    const handleJoinMeeting = () => {
        if (call) {
            call.join();
            setIsSetUpComplete(true);
        }
    };

    return (
        <div className='flex h-screen w-full flex-col items-center justify-center gap-3 text-white'>
            <VideoPreview />

            <div className='flex h-16 w-full items-center justify-center gap-3'>
                <label htmlFor="checkbox" className='flex items-center justify-center gap-2 font-medium  capitalize'>
                    {/* <input type='checkbox' className='h-4 w-4' checked={isMicCamToggle} onChange={() => setIsMicCamToggle(!isMicCamToggle)} /> */}
                    <span>Choose Your  camera and mic</span>
                </label>
                <DeviceSettings />
            </div>

            <Button onClick={handleJoinMeeting} className='capitalize rounded-md bg-green-500 px-4 py-2.5'>
                Join  meeting
            </Button>
        </div>
    )
}

export default MeetingSetUp;
