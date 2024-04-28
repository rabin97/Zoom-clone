"use client";
import React from 'react'
import Image from 'next/image'

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import Link from 'next/link'
import { SidebarLinks } from '@/constants'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'


const MobileNav = () => {
    const pathName = usePathname()
    return (
        <section className='w-full max-w-[264px]'>
            <Sheet>
                <SheetTrigger className='border-none  outline-none'>
                    <Image
                        src={'/icons/hamburger.svg'}
                        alt={'Menu'}
                        width={30}
                        height={30}
                        className='sm:hidden cursor-pointer'
                    />

                </SheetTrigger>
                <SheetContent side={"left"} className='bg-dark-1 border-none'>
                    <Link href={"/"} className='flex items-center gap-1'>
                        <Image
                            src={'/icons/logo.svg'}
                            alt={'Logo'}
                            width={30}
                            height={30}
                        />
                        <p className='uppercase text-[26px] font-extrabold text-white '>mooz</p>
                    </Link>
                    <div className='flex h-[calc(100vh-72px)] flex-col  justify-between overflow-y-auto'>
                        <SheetClose asChild>
                            <section className='flex h-full flex-col gap-6 pt-16 text-white'>
                                <div className='flex flex-1 flex-col gap-6'>
                                    {
                                        SidebarLinks.map((link, index) => {
                                            const isActive = pathName === link.path

                                            return (
                                                <SheetClose asChild key={index} >

                                                    <Link href={link.path} className={cn("flex gap-4 items-center w-full max-w-60 p-4 rounded-lg ", {
                                                        "bg-blue-1": isActive,
                                                    })}>
                                                        <Image
                                                            src={link.icon}
                                                            width={20}
                                                            height={20}
                                                            alt={link.label}
                                                        />
                                                        <p className=' font-semibold'>

                                                            {link.label}
                                                        </p>
                                                    </Link>
                                                </SheetClose>
                                            )
                                        })
                                    }
                                </div>
                            </section>

                        </SheetClose>
                    </div>

                </SheetContent>
            </Sheet >
        </section>

    )
}

export default MobileNav
