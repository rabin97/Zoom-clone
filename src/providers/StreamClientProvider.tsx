"use client";
import { tokenProvider } from '@/actions/stream.action';
import {
    StreamCall,
    StreamVideo,
    StreamVideoClient,
    User,
} from '@stream-io/video-react-sdk';
import React, { useEffect, useState } from 'react';

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
// const userId = 'user-id';
// const token = 'authentication-token';
// const user: User = { id: userId };

// const client = new StreamVideoClient({ apiKey, user, token });
// const call = client.call('default', 'my-first-call');
// call.join({ create: true });

const StreamVideoProvider = ({ children }: { children: React.ReactNode }) => {

    const [videoclient, setVideoclient] = useState<StreamVideoClient>()

    useEffect(() => {
        if (!apiKey) return;
        if (!tokenProvider) return;

        const client = new StreamVideoClient({
            apiKey,
            user: { id: 'user-id' },
            tokenProvider
        });
        setVideoclient(client);
    }, [])
    if (!videoclient) return null;

    return (
        <StreamVideo client={videoclient}>
            {children}
            {/* <StreamCall call={call}>
            </StreamCall> */}
        </StreamVideo>
    );
};

export default StreamVideoProvider;