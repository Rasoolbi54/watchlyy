import UploadVideos from "../components/uploadVideos";


export default function UploadPage() {


  return (
    <main className="min-h-screen mt-20 px-4 py-2">
      <section className="max-w-6xl mx-auto">
        <header className="text-center mb-2">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-[#c84bff]  mb-2">
            Upload Your Video
          </h1>
          <p className="text-gray-800 dark:text-gray-300 text-lg">Share your content with the world</p>
        </header>

        <UploadVideos />
      </section>
    </main>

  );
}