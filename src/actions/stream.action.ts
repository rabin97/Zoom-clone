"use server";

import { currentUser } from "@clerk/nextjs/server";
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecrect = process.env.STREAM_SECTRET_KEY;


export const tokenProvider = async () => {
    const user = await currentUser();
    // console.log("🚀 ~ tokenProvider ~ user:", user)


    if (!apiKey || !apiSecrect) {
        throw new Error('Stream API key and secret key are required');
    }

    // const userId = user
    const userId = user ? user?.id : crypto.randomUUID()
    // console.log("🚀 ~ tokenProvider ~ userId:", userId)

    const client = new StreamClient(apiKey, apiSecrect);

    const exp = Math.round(new Date().getTime() / 1000) + 60 * 60;
    const issued = Math.floor(new Date().getTime() / 1000) - 60;
    const token = client.createToken(userId.slice(0.10), exp, issued);
    return token;
}