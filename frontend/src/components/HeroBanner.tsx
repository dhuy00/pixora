import { ArrowRight } from "lucide-react";
import HeroShowcaseCanvas from "@/components/HeroShowcaseCanvas";

export default function HeroBanner() {
    return (
        <div className="h-[80vh] w-full px-32 mt-8">
            <div className="w-full h-full border border-solid rounded-3xl relative overflow-hidden">
                <HeroShowcaseCanvas />
                <div className="absolute bottom-6 left-6 z-10 border border-solid rounded-xl p-6 bg-background-overlay">
                    <div className="mb-2 font-display text-4xl">
                        DRAW <span className="text-jelly-mint">CRISP PIXELS.</span><br />
                        ANIMATE IN <span className="text-verge-ultraviolet">REALTIME</span>
                    </div>
                    <div className="flex gap-2 text-xs">
                        <button
                            className="group border rounded-full w-36 py-2.5 font-bold tracking-wider border-transparent
                            transition-all cursor-pointer flex items-center justify-center bg-jelly-mint text-black"
                        >
                            <span>LAUNCH STUDIO</span>
                            <ArrowRight
                                className="w-0 opacity-0 group-hover:w-4 group-hover:ml-1 group-hover:opacity-100 transition-all duration-200 overflow-hidden shrink-0"
                                size={16}
                            />
                        </button>
                        <button
                            className="border rounded-full px-6 py-2.5 font-bold tracking-wider border-verge-ultraviolet
                        hover:bg-verge-ultraviolet transition cursor-pointer"
                        >
                            EXPLORE COMMUNITY
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}