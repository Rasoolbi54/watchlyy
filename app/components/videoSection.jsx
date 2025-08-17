'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Clock,
  Monitor,
  Music,
  Gamepad2,
  BookOpen, Dumbbell,
  Tv,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function VideoSection({ videos }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [allVideos, setAllVideos] = useState(videos);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [loadedVideoIds, setLoadedVideoIds] = useState(new Set()); // Track loaded video IDs

  const fetchingRef = useRef(false); // Prevent multiple simultaneous fetches

  //categories to filter at top
  const categories = [
    { id: 'all', label: 'All', icon: null },
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'entertainment', label: 'Entertainment', icon: Music },
    { id: 'anime', label: 'Anime', icon: Tv },
    { id: 'technology', label: 'Technology', icon: Monitor },
    { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'sports', label: 'Sports', icon: Dumbbell },
    { id: 'news', label: 'News', icon: Gamepad2 },
    { id: 'others', label: 'Others', icon: null },
  ];

  // Initialize loaded video IDs when component mounts
  useEffect(() => {
    if (videos && Array.isArray(videos)) {
      const initialIds = new Set(videos.map(video => video._id || video.id));
      setLoadedVideoIds(initialIds);
    }
  }, [videos]);

  const fetchMoreVideos = async (reset = false) => {
    if (fetchingRef.current || loading || (!hasMore && !reset)) return;

    fetchingRef.current = true;
    setLoading(true);

    const targetPage = reset ? 1 : page + 1;

    try {
      const categoryParam = activeCategory !== "all" ? `&category=${activeCategory}` : "";
      const res = await fetch(`/api/videos?page=${targetPage}&limit=6${categoryParam}`);
      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      const fetchedVideos = Array.isArray(data.videos) ? data.videos : [];

      const fetchedIds = new Set(fetchedVideos.map(v => v._id || v.id));

      if (reset) {
        setAllVideos(fetchedVideos);
        setLoadedVideoIds(fetchedIds);
        setPage(1);
        setHasMore(fetchedVideos.length === 6);
      } else {
        const newVideos = fetchedVideos.filter(v => !loadedVideoIds.has(v._id || v.id));
        if (newVideos.length > 0) {
          setAllVideos(prev => [...prev, ...newVideos]);
          setLoadedVideoIds(prev => {
            const ids = new Set(prev);
            newVideos.forEach(v => ids.add(v._id || v.id));
            return ids;
          });
          setPage(targetPage);
          setHasMore(fetchedVideos.length === 6);
        } else {
          setHasMore(false);
        }
      }
    } catch (err) {
      console.error("Error loading videos:", err);
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  };

  useEffect(() => {
    fetchMoreVideos(true); // Reset and fetch from page 1
  }, [activeCategory]);



  //fetches more videos when scrolls down(infinite loading)
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
      hasMore &&
      !loading &&
      !fetchingRef.current
    ) {
      fetchMoreVideos();
    }
  }, [fetchMoreVideos, hasMore, loading]);


  //useEffect to handle scroll
  useEffect(() => {
    // Throttle scroll events
    let timeoutId;
    const throttledHandleScroll = () => {
      if (timeoutId) return;
      timeoutId = setTimeout(() => {
        handleScroll();
        timeoutId = null;
      }, 100); // 100ms throttle
    };

    window.addEventListener('scroll', throttledHandleScroll);
    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [handleScroll]);


  const filteredVideos =
    activeCategory === 'all'
      ? Array.isArray(allVideos) ? allVideos : []
      : Array.isArray(allVideos) ? allVideos.filter(video => video.category === activeCategory) : [];

  // code to show formatted date for every video
  const formatUploadTime = (uploadedAt) => {
    const date = new Date(uploadedAt);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hour ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} day ago`;
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <>
      {/* Category Filters */}
      <section className="flex space-x-2 overflow-x-auto mt-2">
        {categories.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveCategory(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors duration-200 text-xs md:text-md ${activeCategory === id
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
          >
            {Icon && <Icon className="h-4 w-4" />}
            <span>{label}</span>
          </button>
        ))}
      </section>

      {/* No videos message */}
      {filteredVideos.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-800 dark:text-gray-300 text-lg">
            No videos found in this category
          </p>
        </div>
      )}

      {/* Videos Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  md:mt-15  ">
        {filteredVideos.map(video => (
          <Link key={video._id} href={`/video/${video._id}`} passHref
            className="block rounded-lg  overflow-hidden group cursor-pointer  dark:bg-gray-700">

            {/* Thumbnail */}
            <div className="relative bg-gray-100 aspect-[19/9] w-full">
              <Image
                src={video.thumbnailUrl || '/img.png'}
                alt={video.title}
                fill
                priority
                placeholder="blur"
                blurDataURL="/img.png"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                className="object-cover rounded-md shadow-md"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  aria-label="Play video"
                  className="bg-white/90 text-purple-600 p-3 rounded-full hover:bg-white active:scale-95 transition duration-200 ease-in-out"
                >
                  <Play className="h-6 w-6" />
                </button>

              </div>
            </div>

            {/* Details */}
            <div className="p-3">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 text-sm">
                {video.title}
              </h2>

              <div className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-100 px-2">
                <div className="bg-green-600/80 text-white px-2 py-1 rounded capitalize">
                  {video.category}
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatUploadTime(video.uploadedAt)}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Loading indicator */}
      {loading && (
        <div className="text-center py-8">
          <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white dark:bg-gray-800 transition ease-in-out duration-150 cursor-not-allowed">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading more videos...
          </div>
        </div>
      )}

      {/* No more videos message */}
      {!loading && !hasMore && filteredVideos.length > 0 && (
        <div className="text-center py-2">
          <p className="text-gray-800 dark:text-gray-200 text-xs md:text-lg">
            You've reached the end! No more videos.
          </p>
        </div>
      )}


    </>
  );
}
