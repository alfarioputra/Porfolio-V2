import Aurora from "./Aurora"

export default function Background() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Aurora
                colorStops={["#00b8a9","#06b6d4","#00b8a9"]}
                amplitude={2}
                blend={1}
                height={0.4}
                speed={1.2}
                glow={0.6}
                scale={1}
                brightness={1}
                layers={1}
                direction="top"
                opacity={0.5}
                mouseInteraction={false}
                intro
                lightMode={false}
            />
        </div>
    )
}
