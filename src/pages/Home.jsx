import { useState } from 'react';
import TextType from '../components/TextType'
import { ArrowRight, ExternalLink } from 'lucide-react';
import CTAButton from '../components/CTAButton'

export default function Home() {
    const [isHover, setIsHover] = useState({
        project: false,
        contact: false
    })

    return (
        <section className="max-w-5xl mx-auto flex pt-25 p-3">
            <div className='w-full lg:max-w-1/2'>
                <div className='space-y-4'>
                    <h1 className="flex flex-col gap-2 text-4xl text-blue-50 font-bold tracking-tight lg:text-5xl">
                        Frontend
                        <span className='text-blue-200'>Developer</span>
                    </h1>
                    <TextType
                        className='text-xl text-blue-200 my-2'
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

                    <div className='flex gap-6'>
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
                            className="text-white flex gap-2 items-center justify-center text-sm px-6 py-3 rounded-xl border border-[#2c66ed39] cursor-pointer transition-all duration-300 ease-in-out hover:scale-103 hover:bg-[#1d4fd832] hover:border hover:border-[#2C67ED]"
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