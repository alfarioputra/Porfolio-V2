import { useState } from 'react';
import TextType from '../components/TextType'
import { ArrowRight, ExternalLink } from 'lucide-react';
import CTAButton from '../components/CTAButton'
import IdCard from '../components/IdCard';

export default function Home() {
    const [isHover, setIsHover] = useState({
        project: false,
        contact: false
    })

    return (
        <section className="max-w-5xl mx-auto flex flex-col md:flex-row-reverse px-3">
            <div className='absolute w-full h-160 inset-0 z-0'>
                <IdCard />
            </div>
            <div className='grid w-full z-10 pointer-events-none pt-160 md:grid-cols-2 gap-4 md:pt-16'>
                <div className='space-y-4'>
                    <h1 className="flex flex-col gap-2 text-5xl text-blue-50 font-bold tracking-tight sm:text-6xl lg:text-7xl">
                        Frontend
                        <span className='text-blue-200'>Developer</span>
                    </h1>
                    <TextType
                        className='text-lg text-blue-200 my-2 lg:text-xl'
                        text={["Self-Taught IT Student ", "Tech Enthusiast ", "Junior Developer "]}
                        typingSpeed={75}
                        pauseDuration={2200}
                        deletingSpeed={35}
                        deleteMode="backspace"
                        typeEffect="fade"
                        mistakes={0}
                        cursorStyle="bar"
                        cursorGlide
                        showCursor
                        cursorColor="currentColor"
                        prefixColor="currentColor"
                        cursorBlinkDuration={0.55}
                        cursorCharacter="_"
                        prefix=""
                        variableSpeed={{"min":40,"max":170}}
                    />
                    <p className='leading-7 text-[#C0C0DC]'>
                        Menciptakan website yang inovatif, fungsional, dan user-friendly sebagai solusi digital melalui eksplorasi antarmuka web yang rapi dan responsif.
                    </p>

                    <div className='flex gap-6 pointer-events-auto'>
                        <CTAButton
                            label='Projects'
                            className="text-white flex gap-2 items-center justify-center text-sm px-6 py-3 rounded-xl bg-[#2C67ED] cursor-pointer transition-all duration-300 ease-in-out hover:scale-103 hover:bg-[#1D4ED8]"
                            icon={ExternalLink}
                            onMouseEnter={() => setIsHover((prev) => ({...prev, project: true}))}
                            onMouseLeave={() => setIsHover((prev) => ({...prev, project: false}))}
                            isHover={isHover.project}
                        />

                        <CTAButton
                            label='Contact Me'
                            className="text-white flex gap-2 items-center justify-center text-sm px-6 py-3 rounded-xl border border-[#2c66ed39] cursor-pointer transition-all duration-300 ease-in-out backdrop-blur-sm hover:scale-103 hover:bg-[#1d4fd832] hover:border hover:border-[#2C67ED]"
                            icon={ArrowRight}
                            onMouseEnter={() => setIsHover((prev) => ({...prev, contact: true}))}
                            onMouseLeave={() => setIsHover((prev) => ({...prev, contact: false}))}
                            isHover={isHover.contact}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}