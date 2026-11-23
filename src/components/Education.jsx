export default function Education({ logo, school, degree, period }) {
    return (
        <div>
            <div className="h-25 w-full flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 py-4 px-5 backdrop-blur-sm transition-colors hover:border-white/40">
                <div className="grid size-16 shrink-0 place-items-center rounded-lg text-zinc-400">
                    <img src={logo} alt="logo sekolah" />
                </div>
                <div className="w-full flex flex-col">
                    <div className="flex justify-between">
                        <h3 className="font-bold sm:text-lg">{school}</h3>
                        <p>
                            <span 
                                className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-medium"
                            >
                                {period}
                            </span>
                        </p>
                    </div>
                    <div>
                        <p className="text-slate-300">{degree}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}