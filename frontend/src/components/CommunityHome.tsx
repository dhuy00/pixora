import Button from "@/components/ui/Button";

export default function CommunityHome() {
    return (
        <div className="w-full px-32">
            {/* title */}
            <div className="flex flex-col">
                <span className="font-sans text-xl">Trending Dispatches from the Feed</span>
                <div className="flex justify-between">
                    <h2 className="font-display tracking-wider text-[32px]"> COMMUNITY DEMO</h2>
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
        </div>
    )
}