import Particles from './Particles';

export default function Background() {
    return (
        <div
            className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[radial-gradient(ellipse_at_12%_18%,rgba(30,75,160,0.34),transparent_42%),radial-gradient(ellipse_at_92%_78%,rgba(0,76,96,0.2),transparent_44%),linear-gradient(120deg,#07101f_0%,#02050b_55%,#04121a_100%)]"
        >
                <Particles
                    particleColors={["#dceaff", "#83b9ff",,"#ffffff"]}
                    particleCount={1400}
                    particleSpread={10}
                    speed={0.1}
                    particleBaseSize={55}
                    glow={0.2}
                    twinkle={0}
                    moveParticlesOnHover={false}
                    hoverEffect="parallax"
                    sizeRandomness={1}
                    shape="circle"
                    depthOfField={0}
                    connections={false}
                    connectionDistance={110}
                    particleHoverFactor={1}
                    hoverRadius={140}
                    drift="up"
                    driftSpeed={0.5}
                    alphaParticles
                    disableRotation
                    cameraDistance={20}
                    variation={0}
                    opacity={1}
                    clickBurst={false}
                    intro
                    lightMode={false}
                />
        </div>
    )
}
