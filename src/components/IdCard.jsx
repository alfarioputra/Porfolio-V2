import { useEffect, useState } from 'react'
import Lanyard from '../components/Lanyard'
import cardFront from '../assets/card-front.png'

export default function IdCard() {
    const [anchor, setAnchor] = useState('center')
    const [strapLength, setStrapLength] = useState(0.6)
    const [size, setSize] = useState(0.6)

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 640px)')
        const updateLayout = () => {
            setAnchor(mediaQuery.matches ? 'right' : 'center')
            setStrapLength(mediaQuery.matches ? 0.4 : 0.6)
            setSize(mediaQuery.matches ? 0.55 : 0.6)
        }

        updateLayout()
        mediaQuery.addEventListener('change', updateLayout)
        
        return () => mediaQuery.removeEventListener('change', updateLayout)
    }, [])

    console.log(size)
    
    
    return (
        <section className='relative inset-0 top-0 w-full z-0'>
            <div className='w-full h-160 pointer-events-auto'>
                <div className='relative w-full h-full overflow-hidden touch-none'>
                    <Lanyard 
                        frontImage={cardFront} backImage="/card-back.png" strapImage="/band.png"
                        imageFit="cover"
                        cardColor="#111111"
                        orientation="portrait"
                        finish="glossy"
                        cornerRadius={0.2}
                        size={size}
                        anchor={anchor}
                        strapLength={strapLength}
                        strapColor="#111111"
                        strapWidth={0.65}
                        metal="silver"
                        gravity={1}
                        damping={0.5}
                        elasticity={0.5}
                        breeze={0.5}
                        interactive
                        intro
                    />
                </div>
            </div>
        </section>
    )
}