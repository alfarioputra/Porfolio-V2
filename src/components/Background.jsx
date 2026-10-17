import Aurora from "./Aurora"

export default function Background() {
    return (
        // <div className='w-full h-full relative'>
        //     <Aurora
        //         colorStops={["#06b6d4","#3b82f6","#3b82f6"]}
        //         amplitude={2.5}
        //         blend={1}
        //         height={0.35}
        //         speed={1.05}
        //         glow={0}
        //         scale={1}
        //         brightness={1}
        //         layers={3}
        //         direction="top"
        //         opacity={1}
        //         mouseInteraction
        //         intro={false}
        //         lightMode={false}
        //     />
        // </div>
        
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <Aurora
                colorStops={["#4c7575","#3490de","#00b8a9"]}
                amplitude={2.5}
                blend={0.5}
                height={0.3}
                speed={1}
                glow={0.6}
                scale={1}
                brightness={1}
                layers={1}
                direction="top"
                opacity={1}
                mouseInteraction={false}
                intro
                lightMode={false}
            />
        </div>
    )
}
