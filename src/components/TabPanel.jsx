import { useState } from "react"
import { CodeXml, Certificate, Award, Boxes } from "lucide-react"

export default function TabPanel() {
    const [activeTab, setActiveTab] = useState("Projects")

    const tabs = [
        { label: "Projects", icon: CodeXml },
        { label: "Certificates", icon: Certificate },
        { label: "Awards", icon: Award },
        { label: "Tech Stack", icon: Boxes },
    ]

    return (
        <div className="w-full flex justify-between gap-1 rounded-xl border border-white/10 bg-[#080c16]/90 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            {tabs.map(({ label, icon: Icon }) => (
                <button
                    key={label}
                    type="button"
                    aria-pressed={activeTab === label}
                    onClick={() => setActiveTab(label)}
                    className={`flex flex-col w-full items-center justify-center gap-1 rounded-lg px-2 py-3 text-[10px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:px-4 sm:py-4 sm:text-base ${
                        activeTab === label
                            ? "bg-[#2C67ED] text-white shadow-[0_6px_20px_rgba(44,103,237,0.3)] hover:cursor-pointer"
                            : "text-slate-400 hover:cursor-pointer hover:text-slate-100"
                    }`}
                >
                    <Icon aria-hidden="true" className="size-4 shrink-0 sm:size-5" strokeWidth={2.2} />
                    <span className="truncate">{label}</span>
                </button>
            ))}
        </div>
    )
}