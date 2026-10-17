import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import rio from '../../assets/rio.webp'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        }

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="sticky top-0 z-10">
            <nav className={`fixed w-full top-0 transition-all duration-500 ${
                isOpen
                    ? "bg-[#1b1d1c50] backdrop-blur-xl"
                    : scrolled
                    ? "bg-[#1B1D1C50] backdrop-blur-xl"
                    : "bg-transparent"
            }`}>
                <div className="flex justify-between items-center lg:justify-between p-3">
                    <div className="flex items-center justify-center">
                        <h1 className="p-3 font-bold text-gray-200 hover:text-white cursor-pointer">Alfario</h1>
                    </div>

                    {/* desktop */}
                    <ul className="hidden md:flex items-center gap-5">
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer ">Home</li>
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer ">Projects</li>
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer ">About</li>
                    </ul>

                    {/* mobile */}
                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsOpen(!isOpen)} 
                            className={`transition-transform duration-300 ease-in-out text-[#cbdefa] hover:text-white ${isOpen ? "rotate-90" : "rotate-0"}`}
                        >
                            {isOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                <div className={`${isOpen ? 'block transition-transform duration-300 ease-in-out' : 'hidden transition-transform duration-300 ease-in-out'}`}>
                    <ul className="lg:hidden">
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer">Home</li>
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer">Projects</li>
                        <li className="p-3 text-gray-200 hover:text-white cursor-pointer">About</li>
                    </ul>
                </div>

                
            </nav>
        </header>
    )
}