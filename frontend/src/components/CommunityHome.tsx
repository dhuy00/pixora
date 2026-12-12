import Button from "@/components/ui/Button";
import Divider from "./ui/Divider";

export default function CommunityHome() {
    return (
        <div className="w-full px-32">
            {/* title */}
            <div className="flex flex-col">
                <span className="font-sans text-xl">Trending Dispatches from the Feed</span>
                <div className="flex justify-between">
                    <h2 className="font-display tracking-wider text-[36px]"> COMMUNITY DEMO</h2>
                    <div className="flex gap-2">
                        <Button
                            variant="primary"
                            showArrow
                            className="w-56 px-0 h-10"
                        >
                            EXPLORE FULL COMMUNITY
                        </Button>
                    </div>
                </div>
            </div>
            {/* art showcase */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-violet-400 p-4">
                    <div>
                        <span>// 15:42 UTC</span>
                        <span>CREATURES</span>
                    </div>
                    <Divider/>
                    <div className="bg-red-300 h-32">
                        a        
                    </div>
                </div>
                <div className="bg-violet-400">
                    <div>
                        <span>// 15:42 UTC</span>
                        <span>CREATURES</span>
                    </div>
                    <Divider/>
                    <div className="bg-red-300">
                        a        
                    </div>
                </div>
                <div className="bg-violet-400">
                    <div>
                        <span>// 15:42 UTC</span>
                        <span>CREATURES</span>
                    </div>
                    <Divider/>
                    <div className="bg-red-300">
                        a        
                    </div>
                </div>

            </div>
        </div>
    )
}