
export interface DividerProps {
    customStyle?: string
}

export default function Divider ({customStyle = ''} : DividerProps) {
    return (
        <div className={`w-full flex px-32 ${customStyle}`}>
            <span className="w-full h-px bg-image-frame"></span>
        </div>
    )
}