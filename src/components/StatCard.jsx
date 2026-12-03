import { ArrowUpRight } from "lucide-react";

export default function StatCard({ icon: Icon, value, label, description, animation, delay }) {
  return (
    <div data-aos={animation} data-aos-duration={1300} data-aos-delay={delay} className="relative group">
        <div className="relative z-10 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-103 hover:shadow-2xl h-full flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 transition-transform group-hover:rotate-6">
                    {Icon && (
                        <Icon className="w-8 h-8 text-white" />
                    )}
                </div>
                <span 
                    className="text-4xl font-bold text-white"
                    data-aos="fade-up"
                    data-aos-duration="1500"
                    data-aos-anchor-placement="top-bottom"
                >
                    {value}
                </span>
            </div>
            
            <div>
                <p 
                    className="text-sm uppercase tracking-wider text-gray-300 mb-2 font-bold"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-anchor-placement="top-bottom"
                >
                    {label}
                </p>
                
                <div className="flex items-center justify-between">
                    <p
                        className="text-xs text-gray-400"
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        data-aos-anchor-placement="top-bottom"
                    >
                        {description}
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                </div>
            </div>
        </div>
    </div>
  )
}
