export default function Education({ logo, school, degree, period }) {
    return (
        <div className="grid grid-col-1 gap-4 sm:grid-cols-2">
            <div className="h-25 w-full flex items-center gap-5 rounded-xl border border-white/10 bg-slate-900/60 py-4 px-5 backdrop-blur-sm transition-colors hover:border-blue-300/40">
                <div className="grid size-16 shrink-0 place-items-center rounded-lg text-blue-300">
                    <img src={logo} alt="logo school" />
                </div>
                <div>
                    <h3 className="font-bold sm:text-lg">{school}</h3>
                    <p className="text-slate-300">{degree}</p>
                    <p className="font-semibold text-blue-300">{period}</p>
                </div>
            </div>
        </div>
    )
}