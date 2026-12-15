import TabPanel from "../components/TabPanel";

export default function Portfolio() {
    return (
        <section className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-0">
            <div className="text-white text-center">
                <h2 className="text-5xl font-bold sm:text-7xl">Portfolio</h2>
            </div>

            <div className="max-w-4xl mx-auto flex justify-center items-center">
                <TabPanel />
            </div>
        </section>
    )
}