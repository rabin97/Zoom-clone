"use client";
import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";

export const useGetCallById = (id: string) => {
    const client = useStreamVideoClient();
    const [call, setCall] = useState<Call | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isCallLOading, setIsCallLOading] = useState<boolean>(true);

    useEffect(() => {
        if (!client) return;

        const loadCall = async () => {
            setIsCallLOading(true);
            try {
                const { calls } = await client.queryCalls({
                    filter_conditions: {
                        id
                    }
                })
                if (calls.length > 0) {
                    setCall(calls[0]);
                    setIsCallLOading(false);
                }
            } catch (error) {
                setIsCallLOading(false);
                setError('Failed to load call');
            }
        }
        loadCall()
    }, [id, client]);

    return { call, error, isCallLOading };
}