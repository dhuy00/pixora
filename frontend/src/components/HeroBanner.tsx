import HeroShowcaseCanvas from "@/components/HeroShowcaseCanvas";
import Button from "@/components/ui/Button";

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
                        <Button variant="primary" showArrow className="w-36 px-0">
                            LAUNCH STUDIO
                        </Button>
                        <Button variant="secondary">
                            EXPLORE COMMUNITY
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}