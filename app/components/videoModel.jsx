"use client";

import { ChevronDown, X, ThumbsUp, ThumbsDown, Share2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Hls from "hls.js";
import toast from "react-hot-toast";

export default function VideoModal({ playingVideo }) {
    const [showDetails, setShowDetails] = useState(false);
    const videoRef = useRef(null);
    const [likes, setLikes] = useState(playingVideo?.likes || 0);
    const [dislikes, setDislikes] = useState(playingVideo?.dislikes || 0);

    const [userReaction, setUserReaction] = useState(null); // 'like', 'dislike', or null



    function handleCloseVideo() {
        if (typeof window !== "undefined") {
            window.location.href = "/";
        }
    }


    useEffect(() => {
        const video = videoRef.current;
        const streamUrl = playingVideo?.streamUrl;

        if (!video || !streamUrl) return;

        let hls;

        if (Hls.isSupported() && streamUrl.endsWith(".m3u8")) {
            hls = new Hls({ debug: false });
            hls.loadSource(streamUrl);
            hls.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = streamUrl;
        } else {
            video.src = streamUrl;
        }

        video.load();

        return () => {
            if (hls) {
                hls.destroy();
            } else {
                video.removeAttribute("src");
                video.load();
            }
        };
    }, [playingVideo]);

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


    const sendReaction = async (action) => {
        try {

            const res = await fetch(`/api/videos/${playingVideo._id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action }),
            });

            if (res.ok) {
                const data = await res.json();

                setLikes(data.likes);
                setDislikes(data.dislikes);
                setUserReaction(action); // ✅ this prevents multiple likes/dislikes
            } else {
                console.error("Reaction update failed with status:", res.status);
            }
        } catch (err) {
            console.error("Failed to update like/dislike:", err);
        }
    };


    if (!playingVideo) return null;

    return (
        <section className="bg-white dark:bg-gray-800 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-auto mt-1 pb-3">
            <header className="flex items-center justify-between p-3 ">

                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {playingVideo.title || "Untitled Video"}
                </h2>
                <button
                    onClick={handleCloseVideo}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white transition-colors duration-200"
                >
                    <X className="h-5 w-5" />
                    <span className="hidden md:block text-sm font-medium">Close</span>

                </button>
            </header>

            <section >
                <figure className="aspect-video w-full bg-black rounded-lg overflow-hidden">
                    <video
                        ref={videoRef}
                        controls
                        autoPlay
                        preload="metadata"
                        poster={playingVideo.thumbnailUrl}
                        className="w-full h-full"
                        onError={(e) => console.error("Video failed to load:", e)}
                    />

                </figure>
                <article className="sm:mt-4 px-2">
                    <div className="m-3 flex justify-between items-center">
                        <div className="flex items-center space-x-6">
                            <button
                                onClick={() => {
                                    if (userReaction !== "like") sendReaction("like");
                                }}
                                className="flex items-center gap-1 group"
                            >
                                <ThumbsUp
                                    className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-green-500 transition-colors duration-200"
                                    strokeWidth={1.8}
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{likes}</span>
                            </button>

                            <button
                                onClick={() => {
                                    if (userReaction !== "dislike") sendReaction("dislike");
                                }}
                                className="flex items-center gap-1 group"
                            >
                                <ThumbsDown
                                    className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-red-500 transition-colors duration-200"
                                    strokeWidth={1.8}
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{dislikes}</span>
                            </button>

                            <button
                                onClick={() => {
                                    const videoURL = `https://stream-videos.vercel.app/video/${playingVideo._id}`;

                                    if (navigator.share) {
                                        navigator.share({
                                            title: playingVideo.title,
                                            text: "Check out this video!",
                                            url: videoURL,
                                        });
                                    } else {
                                        navigator.clipboard.writeText(videoURL);
                                        toast.success("Link copied to clipboard!");
                                    }
                                }}
                                className="flex items-center gap-1 group"
                            >
                                <Share2
                                    className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-blue-500 transition-colors duration-200"
                                    strokeWidth={1.8}
                                />
                            </button>

                        </div>


                        <span className="text-sm text-gray-800 dark:text-gray-200">
                            Uploaded at: {formatUploadTime(playingVideo.uploadedAt)}
                        </span>
                    </div>

                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="flex items-center mt-2 font-semibold space-x-1 text-gray-800 dark:text-gray-200"
                    >
                        <span>Description</span>
                        <ChevronDown
                            className={`w-4 h-4 mt-1 transform transition-transform ${showDetails ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {showDetails && (
                        <div className="mt-3 px-3">
                            <div className="rounded-xl">
                                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-md">
                                    {playingVideo.description || "No description provided."}
                                </p>
                            </div>
                            <span className="text-gray-800 dark:text-gray-200 text-sm md:text-md">Category :</span>
                            <span className="inline-block m-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 px-3 py-1 rounded">
                                {playingVideo.category || "Uncategorized"}
                            </span>
                        </div>
                    )}
                </article>

            </section>
        </section>

    )
}
