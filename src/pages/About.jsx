import { useEffect } from 'react'
import { CodeXml, Certificate, Award } from 'lucide-react'
import Rio from '../assets/rio.webp'
import man from '../assets/logo/logo-man.webp'
import mts from '../assets/logo/logo-mts.webp'
import dicoding from '../assets/logo/logo-dicoding.webp'
import Education from '../components/Education'
import Experience from '../components/Experience'
import StatCard from '../components/StatCard'
import AOS from 'aos'
import 'aos/dist/aos.css'

const educationData = [
    {
        logo: man,
        school: "MAN 1 Kota Kediri",
        degree: "Madrasah Aliyah",
        period: "2024 - Sekarang",
        animation: "fade-up",
        delay: 100
    },
    {
        logo: mts,
        school: "MTsN 2 Kota Kediri",
        degree: "Madrasah Tsanawiyah",
        period: "2021 - 2024",
        animation: "fade-up",
        delay: 200
    }
]

const experienceData = [
    {
        logo: dicoding,
        experience: "Dicoding Indonesia",
        description: "Coding Camp 2.0 by DBS Foundation",
        status: "Student",
        period: 2026,
        animation: "fade-up",
        delay: 300
    }
]

const statData = [
    {
        icon: CodeXml,
        value: 3,
        label: "Projects",
        description: "Projects built",
        animation: "fade-up"
    },
    {
        icon: Certificate,
        value: 4,
        label: "Certificates",
        description: "Skills validated",
        animation: "fade-up",
        delay: 200
    },
    {
        icon: Award,
        value: 1,
        label: "Awards",
        description: "Achievements attained",
        animation: "fade-up",
        delay: 400
    }
]

const ProfileImage = () => (
        <div
            className="relative group size-70 shrink-0"
            data-aos="fade-up"
            data-aos-duration="1000"
        >
            <div className="relative size-full overflow-hidden rounded-full transition-transform duration-700 group-hover:scale-105">
                <div className="absolute inset-0 z-20 rounded-full border-4 border-white/20 transition-all duration-700 group-hover:scale-105 group-hover:border-white/40" />
                <img
                    src={Rio}
                    alt="Profile"
                    className="size-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                    loading="lazy"
                />

                <div className="absolute inset-0 z-20 hidden opacity-0 transition-all duration-700 group-hover:opacity-100 sm:block">
                    <div className="absolute inset-0 -translate-x-full bg-linear-to-tr from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    <div className="absolute inset-0 translate-y-full bg-linear-to-bl from-transparent via-white/10 to-transparent transition-transform delay-100 duration-1000 group-hover:-translate-y-full" />
                    <div className="absolute inset-0 scale-0 rounded-full border-8 border-white/10 transition-transform duration-700 group-hover:scale-100" />
                </div>
            </div>
        </div>
)

export default function About() {

    useEffect(() => {
        const initAOS = () => {
            AOS.init({
                once: false
            })
        }

        initAOS()
        window.addEventListener('resize', initAOS)
        return () => window.removeEventListener('resize', initAOS)
    }, [])

    return (
        <section className="max-w-6xl mx-auto px-3 xl:p-0">
            <div className="flex flex-col gap-2 items-center text-white mb-10">
                <h2 className="text-4xl font-bold sm:text-6xl" data-aos="zoom-in-up" data-aos-duration="600">About Me</h2>
                <p data-aos="zoom-in-up" data-aos-duration="800">A story of growth and discovery</p>
            </div>
            <div className='w-full flex flex-col items-center justify-center text-white space-y-6 lg:flex-row-reverse lg:gap-10 lg:space-y-0 lg:justify-between'>

                <ProfileImage />
                
                <div className='space-y-6 lg:w-[65%]'>
                    <h2 className='flex flex-col font-bold text-3xl sm:text-4xl lg:text-5xl'>
                        <span className='text-blue-400' data-aos="fade-right" data-aos-duration="1000">Hello, I'm</span>
                        <span data-aos="fade-right" data-aos-duration="1300">Moch. Alfario Putra Lil Huda</span>
                    </h2>
                    <div className='space-y-2'>
                        <p data-aos="fade-right" data-aos-duration="1500">
                            Bisa dipanggil Rio, siswa MAN 1 Kota Kediri. aku kenal dunia programming di awal tahun 2023 lewat tutorial di YouTube yang membahas tentang pemrograman web. Awalnya aku pikir bikin web itu gampang, tapi ekspetasi itu langsung patah ketika belajar JavaScript. Karena sering ngerasa stuck pas ketemu bug, error dan bingung mencari solusi, akhirnya aku sempat memutuskan untuk berhenti belajar coding.
                        </p>
                        <p data-aos="fade-right" data-aos-duration="1700">
                            Di awal tahun 2026 ini rasa penasaranku buat ngulik muncul lagi. Kali ini aku belajar secara otodidak lewat platform <a 
                                className='transition duration-200 ease-in-out hover:text-blue-400'
                                href='https://www.theodinproject.com/' 
                                target="_blank" 
                                rel="noopener noreferrer"
                            >
                                TheOdinProject
                            </a> dan sempet memanfaatkan coding camp gratis dari <a 
                                className='transition duration-200 ease-in-out hover:text-blue-400'
                                href='https://www.theodinproject.com/' 
                                target="_blank" 
                                rel="noopener noreferrer"
                            >
                                Dicoding,
                            </a> serta menggunakan AI untuk membantu memahami logika yang sulit. Sekarang aku fokus mendalami Web Development.

                        </p>
                    </div>
                </div>
            </div>
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-10 mt-16">
                <div className='text-white'>
                    <h3 
                        id="education-heading" 
                        className="mb-6 text-3xl font-bold sm:text-4xl"
                        data-aos="fade-up"
                    >
                            Education
                    </h3>
                    <div className='flex flex-col gap-4'>
                        {educationData.map((education, index) => (
                            <Education key={index} {...education} />
                        ))}
                    </div>
                </div>
                <div className='text-white'>
                    <h3 
                        id="experience-heading" 
                        className="mb-6 text-3xl font-bold sm:text-4xl"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                            Experience
                    </h3>
                    <div className='flex flex-col gap-4'>
                        {experienceData.map((experience, index) => (
                            <Experience key={index} {...experience} />
                        ))}
                    </div>
                </div>
            </section>
            <a>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-5 mt-16 cursor-pointer'>
                    {statData.map((stat) => (
                        <StatCard key={stat.label} {...stat} />
                    ))}
                </div>
            </a>
        </section>
    )
}