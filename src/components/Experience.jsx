export default function Experience ({ logo, experience, description, period, animation, delay }) {
    return (
        <div data-aos={animation} data-aos-delay={delay}>
            <div className="h-25 w-full flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 py-4 px-5 backdrop-blur-sm transition-all duration-250 ease-in-out hover:border-white/40">
                <div className="grid size-16 shrink-0 place-items-center rounded-lg text-zinc-400">
                    <img src={logo} alt="logo pengalaman" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                        <h3 className="min-w-0 flex-1 font-bold leading-tight truncate sm:text-lg">
                            {experience}
                        </h3>
                        <p className="hidden sm:flex items-center">
                            <span 
                                className="shrink-0 text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-medium sm:text-xs"
                            >
                                {period}
                            </span>
                        </p>
                    </div>
                    <div>
                        <p className="truncate text-slate-300 sm:line-clamp-2 sm:whitespace-normal">{description}</p>
                    </div>
                    <p className="sm:hidden">
                        <span 
                            className="text-sm text-zinc-400 font-medium"
                        >
                            {period}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    )
}