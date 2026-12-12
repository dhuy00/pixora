"use client"

type AvatarProps = {
    size?: number
}

export default function Avatar({size = 32}) {
    return (
        <div className="relative">
            <img src="https://img.icons8.com/emoji/1200/fish-emoji.jpg"
            style={{width: size, height: size}}
            className="rounded-full"/>
            <span
                className="absolute rounded-full bg-green-500 bottom-0 right-0 border-2 border-white"
                style={{
                    width: size * 0.3,
                    height: size * 0.3
                }}
            />
        </div>
    )
}