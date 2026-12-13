import { useState } from 'react'
import { Mail, Lock, LogIn, UserRound, Eye, EyeOff } from 'lucide-react'

export default function Login() {
	const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = (e) => {
        e.preventDefault()
        setLoading(true)
    }

    return (
		<div className="min-h-screen flex items-center justify-center px-4">
			<div className="w-full max-w-md">
        		<div className="relative group">
					<div className="relative bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl p-8 space-y-7">
					
						{/* Header */}
						<div className="flex flex-col justify-center items-center space-y-3">
							<h1 className="text-3xl font-bold text-white">Welcome Back</h1>
							<p className="text-gray-400 text-sm">Sign in to manage your portfolio</p>
            			</div>

            			{/* Form */}
            			<form onSubmit={handleLogin} className="space-y-4">
							<div className="space-y-2">
								<label className="text-xs text-gray-400 uppercase tracking-wider">Email</label>
								<div className="flex items-center bg-white/8 border border-white/15 rounded-xl overflow-hidden focus-within:border-blue-500/60 transition-colors">
									<Mail className="w-4 h-4 text-gray-500 ml-4 shrink-0" />
									<input 
										type="email"
                    					placeholder="admin@example.com"
                    					value={email}
                    					onChange={e => setEmail(e.target.value)}
                    					required
                    					className="w-full bg-transparent px-3 py-3 text-gray-100 placeholder-gray-500 text-sm outline-none"
                  					/>
                				</div>
              				</div>
							
							<div className="space-y-2">
                				<label className="text-xs text-gray-400 uppercase tracking-wider">Password</label>
                				<div className="flex items-center bg-white/8 border border-white/15 rounded-xl overflow-hidden focus-within:border-blue-500/60 transition-colors">
                  					<Lock size={16} className="text-gray-500 ml-4 shrink-0" />
                  					<input 
										type={showPassword ? 'text' : 'password'}
                  					  	placeholder="••••••••"
                  					  	value={password}
                  					  	onChange={e => setPassword(e.target.value)}
                  					  	required
                  					  	className="w-full bg-transparent px-3 py-3 text-gray-100 placeholder-gray-500 text-sm outline-none"
                  					/>
									<button
                    					type="button"
                    					onClick={() => setShowPassword(prev => !prev)}
                    					className="mr-4 shrink-0 text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
                  					>
										{ showPassword ? (
											<EyeOff size={16} />
										) : (
											<Eye size={16} />
                    					)}
                  					</button>
                				</div>
              				</div>
							
							<button type="submit" disabled={loading} className="relative group/btn w-full mt-1">
									<div className="relative h-11 bg-blue-600 rounded-xl flex items-center justify-center gap-2 overflow-hidden cursor-pointer">
									<div className="absolute inset-0 scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 bg-blue-700 rounded-r-xl" />
										{ loading ? (
											<div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
										) : (
											<>
                    							<span className="relative text-sm font-medium text-white">Sign In</span>
                    							<LogIn className="relative w-4 h-4 text-white group-hover/btn:translate-x-1 transition-transform duration-300" />
                    						</>
                  						)}
                					</div>
              				</button>
            			</form>
					</div>
    			</div>
    		</div>
    	</div>
    )
}