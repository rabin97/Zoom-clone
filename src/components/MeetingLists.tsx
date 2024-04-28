"use client";
import React, { useState } from 'react'
import MeetingCard from './MeetingCard'
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk'
import { useRouter } from 'next/navigation';

const MeetingLists = () => {

    const router = useRouter()

    const [meetingState, setMeetingState] = useState<
        'isScheduleMeeting' | 'isJoiningMeeting' | 'isInstantMeeting' | undefined
    >(undefined);

    const [values, setValues] = useState({
        // meeting: {
        description: '',
        dateTime: new Date(),
        link: ''
        // time: '',
        // duration: '',
        // participants: []
        // }
    })
    const [callDetails, setCallDetails] = useState<Call>()
    const client = useStreamVideoClient()

    const createMeeting = async () => {
        if (!client) return;
        try {
            const id = crypto.randomUUID();
            const call = client.call('default', id);
            console.log(call)

            if (!call) throw new Error('Failed to create a call');

            const startsAt = values.dateTime.toISOString() || new Date().toISOString();
            const description = values.description || 'Meeting';

            await call.getOrCreate({
                data: {
                    starts_at: startsAt,
                    custom: {
                        description
                    },
                }
            });

            setCallDetails(call);

            if (!values.description) {
                router.push(`/meeting/${call.id}`);
            }

        } catch (err) {
            console.log(err)
        }
    }

    return (
        <section className='grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4'>
            <MeetingCard handleClick={createMeeting} />
            {/* <MeetingCard handleClick={() => setMeetingState('isInstantMeeting')} /> */}
        </section>
    )
}

export default MeetingLists

