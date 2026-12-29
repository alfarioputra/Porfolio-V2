import { useEffect, useState } from "react"
import { X } from "lucide-react"

export default function CardCertificate({ img }) {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if (!isOpen) return

        const handleKeyDown = (event) => {
            if (event.key === "Escape") setIsOpen(false)
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isOpen])

    console.log(isOpen)

    return (
        <>
            <div className="w-full h-full cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-1">
                <button
                    onClick={() => setIsOpen(true)}
                    className="brightness-85 cursor-pointer"
                >
                    <img 
                        src={img} 
                        className="rounded-sm" 
                    />
                </button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Pratinjau sertifikat"
                        className="relative max-h-[90vh] max-w-[90vw]"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="absolute right-3 top-3 flex justify-center items-center rounded-full bg-black/60 text-white shadow-lg cursor-pointer transition-transform duration-200 size-6 sm:size-8 lg:size-9 hover:bg-black/80 hover:scale-105"
                        >
                            <X className="size-4 sm:size-5" />
                        </button>
                        <img
                            src={img}
                            className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
                        />
                    </div>
                </div>
            )}
        </>
    )
}