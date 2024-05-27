import { useUser } from "@clerk/nextjs"
import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react"

export const useGetCalls = () => {
    const [calls, setCalls] = useState<Call[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    const client = useStreamVideoClient()
    const { user } = useUser()

    useEffect(() => {

        const LoadCalls = async () => {
            if (!client || !user?.id) return
            setLoading(true)
            try {
                const { calls } = await client.queryCalls({
                    filter_conditions: {
                        $or: [
                            { created_by_user_id: user?.id },
                            { members: { $in: [user?.id] } },
                        ],
                    },
                    limit: 10,
                    watch: true,
                });
                // const { calls } = await client.queryCalls({
                //     sort: [{ field: 'starts_at', direction: -1 }],
                //     filter_conditions: {
                //         starts_at: { $exists: true },
                //         $or: [
                //             { created_by_user_id: user.id },
                //             { members: { $in: [user.id] } },
                //         ],
                //     },
                // });

                setCalls(calls)
            } catch (error) {
                setError(true)
            } finally {
                setLoading(false)
            }
        }
        LoadCalls()

    }, [client, user?.id])

    // console.log("🚀 ~ useGetCalls ~ calls:", calls)
    const now = new Date();
    const endedCalls = calls.filter(({ state: { startsAt, endedAt } }) => startsAt && new Date(startsAt) < now || !!endedAt)
    // console.log("🚀 ~ useGetCalls ~ endedCalls:", endedCalls)
    const upcomingCalls = calls.filter(({ state: { startsAt, endedAt } }) => startsAt && new Date(startsAt) > now && !endedAt)
    // console.log("🚀 ~ useGetCalls ~ upcomingCalls:", upcomingCalls)

    return { endedCalls, upcomingCalls, loading, error }
}