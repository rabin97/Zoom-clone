"use client";
import React, { useState } from 'react'
import MeetingCard from './MeetingCard'
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk'
import { useRouter } from 'next/navigation';
import MeetingModel from './MeetingModel';
import { Textarea } from './ui/textarea';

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
    // console.log("🚀 ~ MeetingLists ~ values:", values)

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

    const meetingLink = `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${callDetails?.id}`

    return (
        <section className='grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4'>
            <MeetingCard
                img="/icons/add-meeting.svg"
                title="New Meeting"
                description="start an instant meeting"
                className='bg-orange-1'
                handleClick={createMeeting}
            />
            <MeetingCard
                img="/icons/schedule.svg"
                title="Schedule Meeting"
                description="Schedule a meeting"
                className='bg-purple-1'
                handleClick={() => setMeetingState("isScheduleMeeting")}
            />
            {!callDetails ?
                <MeetingModel
                    isOpen={meetingState === "isScheduleMeeting"}
                    onClose={() => setMeetingState(undefined)}
                    title="Create Meeting"
                    handleClick={createMeeting}
                >
                    <div className='flex flex-col gap-2.5'>
                        <label className='text-base  font-normal leading-[22px] text-sky-200'> Add a Description</label>
                        <Textarea
                            className='border-none bg-dark-2 focus-visible:ring-0 focus-visible:ring-offset-0'
                            onChange={(e) => {
                                setValues({ ...values, description: e.target.value })
                            }}
                        />
                    </div>
                    <div className='flex flex-col gap-2.5'>
                        <label className='text-base  font-normal leading-[22px] text-sky-200'> Add a Description</label>
                        <DatePickerDemo onSave={(selectedDate) => {
                            setValues({ ...values, dateTime: selectedDate });
                        }} />
                    </div>

                </MeetingModel>
                :
                <MeetingModel
                    isOpen={meetingState === "isScheduleMeeting"}
                    onClose={() => setMeetingState(undefined)}
                    title="Meeting Created"
                    className="text-center"
                    handleClick={() => {
                        navigator.clipboard.writeText(meetingLink);
                        toast({
                            title: "Meeting Created",
                            className: "bg-dark-2 text-white",
                            description: values.dateTime.toLocaleString("en-us", { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
                        })

                    }}
                    image="/icons/checked.svg"
                    buttonText="Copy Meeting Meeting"
                    buttonIcon="/icons/copy.svg"

                />
            }
            {/* <MeetingCard handleClick={() => setMeetingState('isInstantMeeting')} /> */}
        </section>
    )
}

export default MeetingLists


import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SelectSingleEventHandler } from 'react-day-picker';
import { toast } from './ui/use-toast';

export function DatePickerDemo({ onSave }: { onSave: (selectedDate: Date) => void }) {
    const [date, setDate] = useState<Date | undefined>();

    const handleDateSelect: SelectSingleEventHandler = (day: Date | undefined) => {
        if (day) {
            setDate(day);
            onSave(day);
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant={"outline"}
                    className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    initialFocus
                    className='bg-dark-2 text-white w-full'
                />
            </PopoverContent>
        </Popover>
    );
}
