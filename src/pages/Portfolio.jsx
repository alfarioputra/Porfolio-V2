import { useEffect, useState } from "react";
import TabPanel from "../components/TabPanel";
import CardProjects from "../components/CardProjects";
import { supabase } from "../lib/supabase";

export default function Portfolio() {
    const [activeTab, setActiveTab] = useState("Projects")
    const [projects, setProjects] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const { data, error } = await supabase
                .from("projects")
                .select("*")
                .order("id", { ascending: true })

            if (error) return
            
            setProjects(data)
        }
        fetchData()
    }, [])

    console.log(projects)

    return (
        <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-0">
            <div className="text-white text-center">
                <h2 className="text-5xl font-bold sm:text-7xl">Portfolio</h2>
            </div>

            <div className="w-full flex flex-col space-y-8 items-center justify-center">
                <TabPanel activeTab={activeTab} onTabChange={setActiveTab} />

                {
                    activeTab === "Projects" ? (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {projects.map((project) => (
                                <CardProjects key={project.id} {...project} />
                            ))}
                        </div>
                    ) : (
                        <div className="w-full text-white flex justify-center mt-16">
                            <p>Belum ada data di sini</p>
                        </div>
                    )
                }
            </div>

        </section>
    )
}