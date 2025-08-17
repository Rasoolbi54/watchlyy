'use client'

import { useState, useRef, useEffect } from 'react'
import { Menu, X, User, ChevronDown, Home, Upload, Settings, Moon, Sun } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios'

export default function ClientHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuRef = useRef(null)
    const [mounted, setMounted] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    const [user, setUser] = useState(null);

    //use effect to fetch userdata
    useEffect(() => {
        const UserData = async () => {
            try {
                const res = await axios.get('/api/user');
                if (res.status === 200) {
                    const data = res.data;

                    setUser({ name: data?.name, email: data?.email });
                } else {
                    setUser(null);
                }
            } catch (err) {
                console.log("Error fetching user data");

                setUser(null);
            } finally {
                setMounted(true);
            }
        };

        UserData();
    }, []);


    //theme toggle
    const toggleTheme = async () => {
        const next = isDarkMode ? 'light' : 'dark';
        // Apply theme to document
        document.documentElement.setAttribute('data-theme', next);
        document.documentElement.classList.toggle('dark', next === 'dark');
        setIsDarkMode(next === 'dark');
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const closeMenu = () => setIsMenuOpen(false)

    return (
        <div className="relative" ref={menuRef}>
            {/* Profile Button - Responsive */}

            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle profile menu"
                className="group flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
            >
                <div className="relative">
                    <div className="hidden md:flex w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full items-center justify-center shadow-lg transform transition-transform duration-200 group-hover:scale-105">
                        <User className="h-5 w-5 text-white" />
                    </div>
                </div>

                <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {user?.name || "Guest"}
                    </p>
                    <p className="text-xs text-gray-900 dark:text-gray-200">
                        {user?.email || "guest@gmail.com"}
                    </p>
                </div>


                <div className="md:hidden">
                    {isMenuOpen ? <X className="h-6 w-6 text-black dark:text-white" /> : <Menu className="h-6 w-6 text-black dark:text-white" />}
                </div>
                <div className="hidden md:block">
                    <ChevronDown className={`h-4 w-4 text-gray-800 dark:text-gray-300 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>


            {/* Dropdown Menu - Responsive */}
            {isMenuOpen && (
                <div className="absolute right-0 mt-3 w-64 md:w-64 bg-white md:bg-gray-200 dark:bg-gray-800 md:dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50 transform transition-all duration-200 opacity-100 scale-100">

                    {/* User Info Header */}
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 md:w-6 md:h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || "Guest"}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-200 ">  {user?.email || "guest@gmail.com"}</p>
                            </div>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                        <Link href="/" onClick={closeMenu}>
                            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center space-x-3 transition-colors duration-200 group">
                                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors duration-200">
                                    <Home className="h-4 w-4" />
                                </div>
                                <span className="font-medium">Home</span>
                            </button>
                        </Link>

                        <Link href="/upload" onClick={closeMenu}>
                            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center space-x-3 transition-colors duration-200 group">
                                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors duration-200">
                                    <Upload className="h-4 w-4" />
                                </div>
                                <span className="font-medium">Upload Videos</span>
                            </button>
                        </Link>

                        <div className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center space-x-3 transition-colors duration-200 group">
                            <button
                                onClick={toggleTheme}
                                className="w-full flex items-center space-x-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200 group"
                            >
                                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors duration-200">
                                    {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-5 w-5" />}
                                </div>
                                <span className="font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                            </button>
                        </div>

                        <Link href="/settings" onClick={closeMenu}>
                            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center space-x-3 transition-colors duration-200 group">
                                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors duration-200">
                                    <Settings className="h-4 w-4" />
                                </div>
                                <span className="font-medium">Settings</span>
                            </button>
                        </Link>

                    </div>
                </div>
            )}
        </div>
    )
}