import TextType from '../components/TextType'

export default function Home() {
    return (
        <section className="max-w-6xl mx-auto flex pt-24 p-3">
            <div>
                <h1 className="flex flex-col gap-2 text-4xl text-blue-50 font-bold tracking-tight mb-2 md:text-5xl">
                    Frontend 
                    <span className='text-blue-200'>Developer</span>
                </h1>
                <TextType
                    className='text-xl text-blue-200'
                    text={["Student ", "Tech Enthusiast ", "Junior Developer "]}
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
            </div>
        </section>
    )
}