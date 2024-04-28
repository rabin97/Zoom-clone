import React from 'react'
import StreamVideoProvider from '@/providers/StreamClientProvider'


interface MainLayoutProps {
    children: React.ReactNode

}

const MainLayout: React.FC<MainLayoutProps> = ({
    children
}) => {
    return (
        <main>
            <StreamVideoProvider>
                {children}
            </StreamVideoProvider>
        </main>
    )
}

export default MainLayout
