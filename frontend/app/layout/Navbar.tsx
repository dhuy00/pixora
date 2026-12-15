"use client"

import { PenTool } from "lucide-react"
import PixoraLogo from "../components/PixoraLogo"
import { navItems } from '../constant/navigation'
import Link from "next/link"
import Avatar from "../components/Avatar"
import { useState } from "react"
import { motion } from "framer-motion"
import SearchBar from "../components/SearchBar"


export default function Navbar() {
    const [activeTab, setActiveTab] = useState(1);

    const changeActiveTab = (tab: number) => {
        setActiveTab(tab)
    }

    return (
        <nav className="flex justify-between px-12 py-2 text-ink-muted">
            <div className="flex items-center gap-4">
                <div className="flex items-center">
                    <PixoraLogo />
                    <span className="text-xl font-semibold">Pixora</span>
                </div>
                <ul className="flex items-center bg-surface-muted rounded-full p-1">
                    {
                        navItems.map((item) => {
                            const Icon = item.icon
                            const isActive = item.id === activeTab

                            return (
                                <li key={item.id}
                                    className={`flex ${isActive ? "bg-white" : ''} text-sm items-center
                                     gap-1 py-1 rounded-full px-4 cursor-pointer relative`}
                                    onClick={() => changeActiveTab(item.id)}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-white rounded-full shadow-sm"
                                            transition={{
                                                type: "spring",
                                                stiffness: 600,
                                                damping: 40
                                            }}
                                        />
                                    )}
                                    <Icon
                                        size={16}
                                        className={`relative z-10 transition-colors duration-200 ${isActive ? "text-primary" : ""}`}
                                    />

                                    <span className={`relative z-10 transition-colors duration-200 ${isActive ? "text-black" : ""} }`}>
                                        {item.name}
                                    </span>
                                </li>
                            )

                        })
                    }
                </ul>
            </div>
            <div className="flex">
                <SearchBar/>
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