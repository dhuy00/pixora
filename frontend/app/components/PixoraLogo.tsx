type PixoraLogoProps = {
    size?: number;
}

export default function PixoraLogo({ size = 28 }: PixoraLogoProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
        >
            <rect x="2" y="2" width="24" height="24" rx="6" fill="#131619" />
            <rect x="7" y="7" width="5" height="5" fill="#01d4e5" />
            <rect x="12" y="7" width="5" height="5" fill="#ffffff" />
            <rect x="7" y="12" width="5" height="5" fill="#ffffff" />
            <rect x="16" y="12" width="5" height="5" fill="#10ddc4" />
            <rect x="7" y="17" width="5" height="4" fill="#01d4e5" />
        </svg>
    )
}