"use client";
import { SidebarLinks } from '@/constants'
import { cn } from '@/lib/utils'
import Image from 'next/image';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Sidebar = () => {
    const pathName = usePathname()
    return (
        <section className='sticky left-0 top-0 flex h-screen w-fit flex-col justify-between bg-dark-1 p-6 pt-28 text-white  max-sm:hidden lg:w-[264px]    '>
            <div className='flex flex-col gap-6'>
                {
                    SidebarLinks.map((link, index) => {
                        const isActive = pathName === link.path

                        return (
                            <Link key={index} href={link.path} className={cn("flex gap-4 items-center justify-start p-4 rounded-lg ", {
                                "bg-blue-1": isActive,
                            })}>
                                <Image
                                    src={link.icon}
                                    width={24}
                                    height={24}
                                    alt={link.label}
                                />
                                <p className='text-lg font-semibold max-lg:hidden'>

                                    {link.label}
                                </p>
                            </Link>
                        )
                    })
                }
            </div>

        </section>
    )
}

export default Sidebar
