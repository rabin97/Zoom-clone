"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import MobileNav from './MobileNav'
import { SignedIn, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs'

const Navbar = () => {
    const { user } = useUser()
    return (
        <nav className='flex-between fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10'>
            <Link href={"/"} className='flex items-center gap-1'>
                <Image
                    src={'/icons/logo.svg'}
                    alt={'Logo'}
                    width={30}
                    height={30}
                />
                <p className='uppercase text-[26px] font-extrabold text-white max-sm:hidden'>mooz</p>
            </Link>
            <div className='flex-between gap-5'>

                <SignedIn>
                    <UserButton />
                </SignedIn>
                {
                    !user &&
                    <SignOutButton>
                        <div className='whitespace-nowrap bg-dark-2 text-white w-fit px-4 py-2 rounded-lg border'>
                            <SignInButton />
                        </div>
                    </SignOutButton>
                }
                <MobileNav />
            </div>
        </nav>
    )
}

export default Navbar
