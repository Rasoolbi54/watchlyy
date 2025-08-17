import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { UsersOfVS } from "@/model/userSchema";
import ClientHeader from "./profile";

const JWT_SECRET = "asdfghjklzxcvbnm"; // Use env in prod

export default async function Header() {
  

  return (
    <header className="bg-white text-black dark:text-white
      dark:bg-gray-900 dark:bg-none shadow-lg fixed top-0 z-50 w-full transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          <div className="flex items-center space-x-2">
            <span className="  text-3xl font-extrabold hover:scale-110 transition-transform duration-300 ease-in-out">
              Watchly
            </span>
          </div>

          {/* Pass user prop to client component */}
          <ClientHeader/>
        </div>
      </nav>
    </header>
  );
}
