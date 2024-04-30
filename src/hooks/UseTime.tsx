"use client"
import { useEffect, useState } from "react";

export const useTime = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timerID = setInterval(() => tick(), 1000);
        return () => clearInterval(timerID);
    }, []);

    const tick = () => {
        setCurrentTime(new Date());
    }
    return { currentTime }
}