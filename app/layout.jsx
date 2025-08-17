
import Header from "./components/header";
import "./globals.css";
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: "Watchly",
  description:
    "Watchly is a powerful video sharing and streaming platform.You can watch videos for free without any login. Upload, share and watch videos anytime, anywhere. Fast, secure and user-friendly.",
  keywords: [
    "StreamVideos",
    "video streaming app",
    "upload videos",
    "stream videos online",
    "Next.js video platform",
    "watch online videos",
    "YouTube alternative",
    "video content platform",
  ],
  authors: [{ name: "Rasoolbi" }],
  icons: {
    // icon: "/sv.png", 
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      className="min-h-screen bg-white dark:bg-gray-800 dark:bg-none"
      >
        <Header/>
         <Toaster
  position="top-center"
  toastOptions={{
    
  }}
/>

        {children}
      </body>
    </html>
  );
}
