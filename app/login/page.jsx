'use client';
import { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const Login = () => {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

   
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const togglePassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('/api/login', form);
            toast.success(res.data.msg);
            router.push('/');
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center ">
            <div className="w-full max-w-md p-5 pb-3 bg-gray-200/90 dark:bg-gray-900/90 rounded-2xl shadow-2xl backdrop-blur-2xl ">
                <h2 className="text-4xl font-bold text-center mb-8 text-purple-900 dark:text-gray-200">
                    Welcome
                </h2>


                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email */}
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-500" size={22} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-800 dark:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder-gray-400"
                            autoComplete="email"
                        />
                    </div>
                    {/* Password */}
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400" size={22} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-800 dark:text-white transition focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent placeholder-gray-400"
                            autoComplete="current-password"
                        />
                        <span
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-pink-500 transition"
                            onClick={togglePassword}
                            tabIndex={0}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            role="button"
                        >
                            {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
                        </span>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 bg-green-600 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 
    ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-green-700 active:scale-95"}
  `}
                    >
                        {loading ? <span className="animate-pulse">Logging in...</span> : 'Login'}
                    </button>
                </form>
                <div className="mt-5 text-center text-gray-600 dark:text-gray-200 text-sm">
                    Don&apos;t have an account?&nbsp;
                    <a href="/register" className="font-medium text-blue-600  hover:underline">Sign up</a>
                </div>
            </div>
            {/* Simple keyframe for fade-in animation */}
            <style jsx global>{`
        .animate-fadeIn { animation: fadeIn 0.8s ease; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px);}
          to   { opacity: 1; transform: translateY(0);}
        }
      `}</style>
        </div>
    );
};

export default Login;
