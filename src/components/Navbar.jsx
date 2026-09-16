import React from "react";

export default function Navbar() {
    return (
        <header className="bg-white">
            <nav className="flex justify-center items-center py-3">
                <ul className="hidden lg:flex items-center gap-5">
                    <li className="p-2 hover:bg-sky-400 hover:text-white rounded-md cursor-pointer">Home</li>
                    <li className="p-2 hover:bg-sky-400 hover:text-white rounded-md cursor-pointer">About</li>
                    <li className="p-2 hover:bg-sky-400 hover:text-white rounded-md cursor-pointer">Experience</li>
                </ul>
            </nav>
        </header>
    )
}