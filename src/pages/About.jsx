import Rio from '../assets/rio.webp'

export default function About() {
    return (
        <section className="max-w-5xl mx-auto px-3">
            <div className="flex flex-col gap-2 items-center text-white mb-10">
                <h2 className="text-4xl font-bold sm:text-6xl">About Me</h2>
                <p>A story of growth and discovery</p>
            </div>
            <div className='w-full flex flex-col items-center justify-center text-white space-y-6 lg:flex-row-reverse lg:gap-10 lg:space-y-0 lg:justify-between'>
                <div className='size-70'>
                    <img src={Rio} className='w-full h-full rounded-full object-cover' alt='profile img' />
                </div>
                <div className='space-y-6 lg:w-[65%]'>
                    <h2 className='flex flex-col font-bold text-3xl sm:text-4xl lg:text-5xl'>
                        <span className='text-blue-400'>Hello, I'm</span>
                        Moch. Alfario Putra Lil Huda
                    </h2>
                    <div className='space-y-2'>
                        <p>
                            You can call me Rio, siswa MAN 1 Kota Kediri. aku kenal dunia programming di awal tahun 2023 lewat tutorial HTML dan CSS di YouTube. Awalnya aku pikir bikin web itu gampang, tapi ekspetasi itu langsung patah ketika belajar JavaScript.
                        </p>
                        <p>
                            Karena sering ngerasa stuck pas ketemu bug, error dan bingung mencari solusi, akhirnya aku sempat memutuskan untuk berhenti belajar coding.
                        </p>
                        <p>
                            Di awal tahun 2026 ini rasa penasaranku buat ngulik coding muncul lagi. Kali ini aku belajar lebih terstruktur lewat platform seperti Dicoding dan TheOdinProject, serta memanfaatkan AI untuk membantu memahami logika yang sulit. Sekarang aku fokus mendalami Web Development.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}