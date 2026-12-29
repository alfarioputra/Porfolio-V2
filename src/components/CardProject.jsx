import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { toSlug } from "../utils/slug";

export default function CardProject ({ Img, Title, Description, id }) {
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
                        loading="lazy"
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
                        { id ? (
                            <Link
                                to={`/project/${toSlug(Title)}`}
                                onClick={handleDetails}
                                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white/90 transition-all duration-200 hover:scale-103 focus:outline-none"
                            >
                                <span className="text-sm font-medium">Details</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        ) : (
                            <span className="text-gray-500 text-sm">
                                Details Not Available
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
