"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Plus, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import { navItems, DEFAULT_ACTIVE_TAB } from "@/constants/navigation";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<number>(DEFAULT_ACTIVE_TAB);
  const isLogin = false;

  return (
    <nav
      className="flex justify-between w-full border-solid border-b
       border-image-frame px-32 py-4 font-mono items-center text-xs"
    >
      <Link href="/" className="flex items-center gap-2.5 cursor-pointer group">
        <Image
          src="/logo.svg"
          alt="Pixora Logo"
          width={28}
          height={28}
          className="transition-transform duration-200 group-hover:scale-110"
        />
        <span className="font-display text-2xl tracking-wide">PIXORA</span>
      </Link>

      <div className="flex items-center gap-2 border-solid border border-secondary-text px-3 py-2.5 w-1/4">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search sprites, #tags"
          className="font-sans focus:outline-none w-full bg-transparent"
        />
      </div>

      <ul className="flex justify-between gap-6 font-bold w-[20%]">
        {navItems.map((item) => (
          <li
            key={item.id}
            className={`cursor-pointer tracking-wider py-1 transition
              ${
                item.id === activeTab
                  ? "border-b border-solid text-jelly-mint"
                  : "hover:text-deep-link-blue"
              }`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.text}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <button
          className="border rounded-full px-6 py-2.5 font-bold tracking-wider border-verge-ultraviolet
          hover:bg-verge-ultraviolet transition cursor-pointer"
        >
          IMAGE TO PIXEL
        </button>
        {isLogin ? (
          <button
            className="border rounded-full px-6 py-2.5 font-bold tracking-wider border-transparent gap-1
            hover:bg-gray-primary transition cursor-pointer flex items-center bg-jelly-mint text-black
            hover:shadow-outline"
          >
            <Plus size={16} />
            <span>NEW CANVAS</span>
          </button>
        ) : (
          <button
            className="group border rounded-full w-28 py-2.5 font-bold tracking-wider border-transparent
            transition-all cursor-pointer flex items-center justify-center bg-jelly-mint text-black"
          >
            <User size={16} className="mr-1 shrink-0" />
            <span>LOGIN</span>
            <ArrowRight
              className="w-0 opacity-0 group-hover:w-4 group-hover:ml-1 group-hover:opacity-100 transition-all duration-200 overflow-hidden shrink-0"
              size={16}
            />
          </button>
        )}
      </div>
    </nav>
  );
}
