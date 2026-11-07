export default function SocialLinks({ icon, link, label }) {
    return (
        <div className="flex gap-2.5">
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-xl border border-[#2c66ed39] backdrop-blur-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-[#2C67ED] hover:bg-[#1d4fd832]"
            >
                <span
                    aria-hidden="true"
                    className="size-4 bg-[#83B2E8]"
                    style={{
                        mask: `url("${icon}") center / contain no-repeat`,
                        WebkitMask: `url("${icon}") center / contain no-repeat`
                    }}
                />
            </a>
        </div>
    )
}