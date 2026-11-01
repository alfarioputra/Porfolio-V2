export default function CTAButton({ href, label, className, icon: Icon, onMouseEnter, onMouseLeave, isHover }) {
    return (
        <a href={href}>
            <button
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                className={className}
            >
                {label}
                {Icon && (
                    <Icon 
                        size={16} 
                        className={`${
                            isHover 
                                ? 'rotate-45 transition-all duration-300 ease-in-out' 
                                : ' rotate-0 transition-all duration-300 ease-in-out'
                        }`} 
                    />
                )}
            </button>
        </a>
    )
}