'use client'
import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useRouter } from "next/navigation"

const SettingsPage = ({ closeMenu }) => {
  const router = useRouter()
  const [signOutModalOpen, setSignOutModalOpen] = useState(false)

  const handleSignOut = async () => {
    setSignOutModalOpen(false)
    await fetch("/api/signout")
    router.push("/")
  }

  return (
    <div className='flex justify-center mt-20 p-2'>


      <div className="w-full max-w-2xl text-center p-2 md:p-4 space-y-6 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md rounded-xl shadow-lg">
        <h1 className="flex items-center justify-center gap-2 text-4xl font-bold text-gray-800 dark:text-purple-700 mb-4">
          Settings
        </h1>

        {/* Cookie Preferences */}
        <div className="p-5 bg-transparent rounded-lg text-left space-y-2 border border-purple-300 dark:border-purple-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Cookie Preferences</h2>
          <p className="text-gray-800 dark:text-gray-200 text-sm">
            We use cookies to improve your browsing experience, analyze site traffic, personalize content, and serve targeted ads.
          </p>
        

        </div>

        {/* Terms & Conditions */}
        <div className="p-5 bg-transparent rounded-lg text-left space-y-2 border border-purple-300 dark:border-purple-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Terms & Conditions</h2>
          <p className="text-gray-800 dark:text-gray-200 text-sm">
            By using this platform, you agree to our Terms of Service. This includes abiding by our content policies and respecting user privacy.
          </p>

        </div>

        <button
          onClick={() => {
            closeMenu?.()
            setSignOutModalOpen(true)
          }}
          className=" bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-3 "
        >
          <span className="font-medium">Sign Out</span>
        </button>


        {/* Sign out modal */}
        {signOutModalOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            role="dialog"
            aria-modal="true"
          >
            <div className="rounded-xl p-4 sm:p-6 max-w-md w-full bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700">
              <header className="flex items-center justify-between mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Confirm Sign Out
                </h3>
                <button
                  onClick={() => setSignOutModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </header>
              <main>
                <p className="mb-6 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Are you sure you want to sign out? You'll need to sign in again to access your account.
                </p>
              </main>
              <footer className="flex gap-3">
                <button
                  onClick={() => setSignOutModalOpen(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors duration-200 font-medium text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium shadow-sm text-sm"
                >
                  Sign Out
                </button>
              </footer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SettingsPage
