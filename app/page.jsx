import VideoSection from './components/videoSection';

export default async function HomePage() {
  try {
    console.log("BASE URL:", process.env.NEXT_PUBLIC_BASE_URL);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/videos?page=1&limit=6`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch videos. Status: ${res.status}`);
    }

    const data = await res.json().catch(() => null);

    if (!data || !data.videos) {
      throw new Error("Invalid API response");
    }

    const { videos } = data;

    return (
      <main className="mt-16">
        <section className="max-w-full mx-auto px-1 sm:px-4 lg:px-5 py-2 md:py-4">
          <VideoSection videos={videos} />
        </section>
      </main>
    );
  } catch (error) {
    console.error('Error loading videos:', error?.message || error, error);

    return (
      <main className="min-h-screen flex items-center justify-center ">
        <div className="p-6 max-w-md text-center bg-white dark:bg-gray-900 border border-red-300 dark:border-red-700 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
            Oops! Something went wrong
          </h1>
          <p className="text-red-500 dark:text-red-300">
            Failed to load videos. Please try again later.
          </p>
        </div>
      </main>
    );
  }
}
