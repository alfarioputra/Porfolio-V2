import TextType from '../components/TextType'

export default function Home() {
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
                </div>
            </div>
        </section>
    )
}