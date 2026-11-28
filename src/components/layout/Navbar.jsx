import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [activeSection, setActiveSection] = useState("Home");
    
    const navItems = [
        { href: "#Home", label: "Home" },
        { href: "#About", label: "About" },
        { href: "#Portofolio", label: "Portofolio" },
        { href: "#Contact", label: "Contact" },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        if (href) {
            const top = href.offsetTop - 100;
            window.scrollTo({
                top: top,
                behavior: "smooth"
            });
        }
        setIsOpen(false);
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        }

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-20 transition-[top] duration-500 ease-in-out
            ${ scrolled ? "md:top-4" : "md:top-0" }
        `}>
            <nav className={`mx-auto w-full max-w-full backdrop-blur-xs transition-all duration-500 ease-in-out ${
                isOpen
                    ? "bg-[#1b1d1c50] backdrop-blur-xs"
                    : scrolled
                    ? "bg-[#1b1d1c50] backdrop-blur-xl max-w-xl mx-auto md:rounded-full md:shadow-[inset_3px_3px_6px_0_rgb(204,219,232),inset_-3px_-3px_6px_1px_rgba(255,255,255,0.5)] md:shadow-white/5style(navbar): refine pill shadow and blue accents0"
                    : "bg-transparent"
            }`}>
                <div className={`flex justify-between items-center max-w-5xl mx-auto py-3 px-5 lg:justify-between lg:px-0 
                    ${ scrolled ? "lg:px-5" : "lg:px-0" } 
                `}>
                    <div className="flex items-center justify-center">
                        <h1 className={`text-lg font-bold text-blue-400 cursor-pointer`}>Alfario</h1>
                    </div>

                    {/* desktop */}
                    <div className="hidden md:block">
                        <div className="flex items-center space-x-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    className="group relative py-1 text-sm font-medium"
                                >
                                    <span
                                        className={`relative z-10 transition-colors duration-300 ${
                                            activeSection === item.label
                                                ? "text-blue-400 bg-clip-text font-semibold"
                                                : "text-gray-200 group-hover:text-blue-400"
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                    <span
                                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-400 rounded-full transform origin-left transition-transform duration-300 ${
                                            activeSection === item.label
                                                ? "scale-x-100"
                                                : "scale-x-0 group-hover:scale-x-100"
                                        }`}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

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
                    <div className="px-4 py-6 space-y-4">
                        {navItems.map((item, index) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className={`block px-4 py-3 text-lg font-medium transition-all duration-300 ease ${
                                    activeSection === item.label
                                    ? "text-blue-400 bg-clip-text font-semibold"
                                    : "text-gray-200 hover:text-blue-400"
                                }`}
                                style={{
                                    transitionDelay: `${index * 100}ms`,
                                    transform: isOpen ? "translateX(0)" : "translateX(50px)",
                                    opacity: isOpen ? 1 : 0,
                                }}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    )
}