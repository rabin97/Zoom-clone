"use client";
import React from "react";
import { useRouter } from "next/navigation";

import { useGetCalls } from "@/hooks/useGetCalls";
import { Call } from "@stream-io/video-react-sdk";

import MeetingCardLists from "./MeetingCardLists";

interface CallListProps {
    type: "upcoming" | "ended";
}

const CallList: React.FC<CallListProps> = ({ type }) => {
    const router = useRouter();

    const { endedCalls, upcomingCalls, loading, error } = useGetCalls();

    const getCalls = () => {
        switch (type) {
            case "upcoming":
                return upcomingCalls;
            case "ended":
                return endedCalls;
            default:
                return [];
        }
    };
    const getNoCalls = () => {
        switch (type) {
            case "upcoming":
                return "No Upcoming calls";
            case "ended":
                return "No Ended calls";
            default:
                return "";
        }
    };

    const calls = getCalls();
    const noCallsMessage = getNoCalls();

    return (
        <div className="grid grid-cols-1  lg:grid-cols-2 gap-5 ">
            {calls && calls.length > 0 ? (
                calls.map((call: Call) => (
                    <MeetingCardLists
                        key={call.id}
                        title={call.state.custom.description || "No Title"}
                        date={call.state.startsAt?.toLocaleDateString() || "No Date"}
                        icon={
                            type === "upcoming" ?
                                "/icons/upcoming.svg" :
                                "/icons/call-ended.svg"
                        }
                        isPreviousMeeting={type === "ended"}
                        buttonIcon1=""
                        buttonText={type === "upcoming" ? "Join" : "View"}
                        handleClick={() => router.push(`/meeting/${call.id}`)}
                        link={type === "upcoming" ? `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${call.id}` : "#"}
                    />
                ))
            ) : (
                <>
                    <h1 className="text-white">{noCallsMessage}</h1>
                </>
            )}
        </div>
    );
};

export default CallList;
