"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Plus, User } from "lucide-react";
import { useState } from "react";
import { navItems, DEFAULT_ACTIVE_TAB } from "@/constants/navigation";
import Button from "@/components/ui/Button";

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
        <Button variant="secondary">IMAGE TO PIXEL</Button>
        {isLogin ? (
          <Button variant="primary-ghost" leftIcon={<Plus size={16} />}>
            NEW CANVAS
          </Button>
        ) : (
          <Button
            variant="primary"
            leftIcon={<User size={16} />}
            showArrow
            className="w-28 px-0"
          >
            LOGIN
          </Button>
        )}
      </div>
    </nav>
  );
}
