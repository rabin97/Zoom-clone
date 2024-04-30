import { useEffect } from "react"


const useLocalStorage = (key: string, initialValue: string) => {

    const setToLocalStorage = (value: string) => {
        localStorage.setItem(key, value)

    }

    const reomveFromLocalStorage = () => {
        localStorage.removeItem(key)
    }

    useEffect(() => {

        if (initialValue != undefined && localStorage.getItem(key) === null) {
            reomveFromLocalStorage()
        }
        return () => {
            reomveFromLocalStorage()
        }
    }, [key, initialValue])

    // Clear the variable from local storage when the user leaves the website
    useEffect(() => {
        const handleBeforeUnload = () => {
            reomveFromLocalStorage();
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [key]);

    return {
        getValue: () => localStorage.getItem(key),
        setValue: setToLocalStorage,
        clearValue: reomveFromLocalStorage
    };


}
export default useLocalStorage;