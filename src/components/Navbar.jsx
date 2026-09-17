import { useState } from "react";
import { Feather, Menu, X } from "lucide-react";
import rio from '../assets/rio.webp'

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="bg-white/50 backdrop-blur-md">
            <nav className="flex justify-between lg:justify-between items-center p-3">
                <div className="flex items-center justify-center w-10 h-10">
                    <img src={rio} className="w-full h-full object-cover rounded-full" />
                </div>
                
                <div className="lg:hidden">
                    <button 
                        onClick={() => setIsOpen(!isOpen)} 
                        className={`transition-transform duration-300 ease-in-out  ${isOpen ? "rotate-90" : "rotate-0"}`}
                    >
                        {isOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                <ul className="hidden lg:flex items-center gap-5">
                    <li className="p-3 hover:text-white cursor-pointer">Home</li>
                    <li className="p-3 hover:text-white cursor-pointer">About</li>
                    <li className="p-3 hover:text-white cursor-pointer">Experience</li>
                </ul>
                
            </nav>
        </header>
    )
}