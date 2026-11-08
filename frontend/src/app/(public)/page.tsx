"use client"
import { Search, Plus, User, ArrowRight } from "lucide-react";
import { useState } from "react";

const navItems = [
  {
    id: 0,
    text: 'HOME',
  },
  {
    id: 1,
    text: 'STUDIO',
  },
  {
    id: 2,
    text: 'COMMUNITY',
  },

]

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState(1)
  const isLogin = false;

  return (
    <main className="flex min-h-screen flex-col items-center">
      <nav className="flex justify-between bg-red-400n w-full  border-solid border-b-[1px]
       border-image-frame px-32 py-4 font-mono items-center text-xs">
        <a className="font-display text-2xl">PIXORA</a>
        <div className="flex items-center gap-2 border-solid border border-secondary-text px-3 py-2.5 w-1/4">
          <Search size={16} />
          <input type="text" placeholder="Search sprites, #tags" className="font-sans focus:outline-none" />
        </div>
        <ul className="flex justify-between gap-6 font-bold w-[20%]">
          {
            navItems.map((item, index) => (
              <li
                key={item.id}
                className={`cursor-pointer tracking-wider py-1 transition
                ${item.id == activeTab ? 'border-b border-solid text-jelly-mint' : 'hover:text-deep-link-blue'}`}
                onClick={() => setActiveTab(item.id)}>
                {item.text}
              </li>
            ))
          }
        </ul>
        <div className="flex gap-2">
          <button className="border rounded-full px-6 py-2.5 font-bold tracking-wider border-verge-ultraviolet
          hover:bg-verge-ultraviolet transition cursor-pointer">
            IMAGE TO PIXEL
          </button>
          {
            isLogin ? (
              <button className="border rounded-full px-6 py-2.5 font-bold tracking-wider border-transparent gap-1
            hover:bg-gray-primary transition cursor-pointer flex items-center bg-jelly-mint text-black
              hover:shadow-outline">
                <Plus size={16} />
                <span>NEW CANVAS</span>
              </button>
            ) : (
              <button className="group border rounded-full px-6 py-2.5 font-bold tracking-wider border-transparent gap-1
              transition cursor-pointer flex items-center bg-jelly-mint text-black">
                <User size={16}/>
                <span>LOGIN</span>
                <ArrowRight className="" size={16}/>
              </button>
            )
          }

        </div>
      </nav>
    </main>
  );
}
