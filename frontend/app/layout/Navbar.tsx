"use client"

import { PenTool } from "lucide-react"
import PixoraLogo from "../components/PixoraLogo"
import { navItems } from '../constant/navigation'
import Link from "next/link"
import Avatar from "../components/Avatar"
import { useState } from "react"

export default function Navbar() {
    const [activeTab, setActiveTab] = useState(1);

    const changeActiveTab = (tab: number) => {
        setActiveTab(tab)
    } 

    return (
        <nav className="flex justify-between px-12 py-2">
            <div className="flex items-center gap-4">
                <div className="flex items-center">
                    <PixoraLogo />
                    <span className="text-xl font-semibold">Pixora</span>
                </div>
                <ul className="flex items-center bg-surface-muted rounded-full p-1">
                    {
                        navItems.map((item) => {
                            const Icon = item.icon

                            return (
                                <li key={item.id} 
                                    className={`flex ${item.id == activeTab ? "bg-white" : ''} text-sm items-center
                                     gap-1 py-1 rounded-full px-2 cursor-pointer`}
                                    onClick={() => changeActiveTab(item.id)}
                                >
                                    <Icon size={16} className={`${item.id == activeTab ? "text-primary" : ''}`}/>
                                    {item.name}
                                    <span></span>
                                </li>
                            )

                        })
                    }
                </ul>
            </div>
            <div className="flex">
                <div>
                    <input type="text" placeholder="Search sprites, artists, #tags..." />
                </div>
                <Link href="/drawing" className="flex items-center gap-2">
                    <PenTool />
                    <span>Start drawing</span>
                </Link>
                <div className="flex items-center">
                    <Avatar />
                    <span>@dhuy</span>
                </div>
            </div>
        </nav>
    )
}