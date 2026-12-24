import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { toSlug } from "../utils/slug";

export default function CardProject ({ Img, Title, Description, Link: ProjectLink, id }) {
    const handleLiveDemo = (e) => {
        if (!ProjectLink) {
            console.log("ProjectLink kosong")
            e.preventDefault()
            alert("Live demo link is not available")
        }
    }

    const handleDetails = (e) => {
        if (!id) {
            console.log("ID kosong")
            e.preventDefault()
            alert("Project details are not available")
        }
    }

  return (
    <div className="group relative w-full">
        <div className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-300">
            
            <div className="relative p-5 z-10">
                <div className="relative overflow-hidden rounded-lg">
                    <img
                        src={Img}
                        alt={Title}
                        className="w-full h-full object-cover object-top aspect-16/8 transform group-hover:scale-103 transition-transform duration-500"
                    />
                </div>

                <div className="mt-4 space-y-3">
                    <h3 className="text-xl font-semibold bg-linear-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
                        {Title}
                    </h3>

                    <p className="text-gray-300/80 text-sm leading-relaxed line-clamp-2">
                        {Description}
                    </p>

                    <div className="pt-4 flex items-center justify-between">
                        { ProjectLink ? (
                            <a 
                                href={ProjectLink || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleLiveDemo}
                                className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
                            >
                                <span className="text-sm font-medium">Live Demo</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        ) : (
                            <span className="text-gray-500 text-sm">
                                Demo Not Available
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
