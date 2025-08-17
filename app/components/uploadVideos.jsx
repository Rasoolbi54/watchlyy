"use client"

import { useState } from 'react';
import { Upload, Video, Image, X } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const UploadVideos = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        videoUrl: '',
        thumbnailUrl: '',
    });
    const [videoFile, setVideoFile] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);
    const [videoPreview, setVideoPreview] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setVideoFile(file);
            const url = URL.createObjectURL(file);
            setVideoPreview(url);
        }
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setThumbnailFile(file);
            const url = URL.createObjectURL(file);
            setThumbnailPreview(url);
        }
    };

    const removeVideo = () => {
        setVideoFile(null);
        if (videoPreview) {
            URL.revokeObjectURL(videoPreview);
            setVideoPreview(null);
        }
    };

    const removeThumbnail = () => {
        setThumbnailFile(null);
        if (thumbnailPreview) {
            URL.revokeObjectURL(thumbnailPreview);
            setThumbnailPreview(null);
        }
    };

    const resetForm = () => {
        setFormData({ title: '', description: '', category: '' });
        setVideoFile(null);
        setThumbnailFile(null);
    };


    const uploadToCloudinary = async (file, resourceType) => {
        // STEP 1: Get signature from your API
        const sigRes = await axios.get('/api/cloudinary');
        const { signature, timestamp, apiKey, cloudName, uploadPreset, folder } = sigRes.data;

        // STEP 2: Prepare upload form data
        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', apiKey);
        formData.append('timestamp', timestamp);
        formData.append('upload_preset', uploadPreset);
        formData.append('signature', signature);
        formData.append('folder', folder);

        // STEP 3: Upload to Cloudinary
        const uploadRes = await axios.post(
            `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
            formData
        );

        const data = uploadRes.data;

        return {
            videoUrl: data.secure_url,
            streamUrl: data.eager?.[0]?.secure_url || '',
            publicId: data.public_id,
        };
    };


    const extractPublicId = (url) => {
        const parts = url.split('/');
        const folderIndex = parts.indexOf('videos');
        const publicIdWithExt = parts.slice(folderIndex).join('/');
        return publicIdWithExt.replace(/\.[^/.]+$/, ''); // remove extension
    };

    //submit the data to cloudinary and db
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!videoFile || !thumbnailFile) {
         toast.error('Please select both video and thumbnail.');
            return;
        }

        try {
            setUploading(true);

            // STEP 1: Upload video
            const { videoUrl, streamUrl } = await uploadToCloudinary(videoFile, 'video');

            // STEP 2: Validate streamUrl
            if (!streamUrl) {
                const publicId = extractPublicId(videoUrl);

                // Fire-and-forget delete call (don't await)
                axios.post('/api/cloudinary/delete', { publicId }).catch(console.error);

                toast.error("Unable to upload this video. Please re-upload the video.");
                return; // stop further processing immediately
            }

            // STEP 3: Upload thumbnail
            const { videoUrl: thumbnailUrl } = await uploadToCloudinary(thumbnailFile, 'image');

            const finalData = {
                ...formData,
                videoUrl,
                streamUrl,
                thumbnailUrl,
                uploadedAt: new Date(),
            };

            // STEP 4: Save to backend
            const res = await axios.post('/api/videos', finalData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            toast.success('Upload successful');
            resetForm();

        } catch (error) {
            console.error('Upload failed:', error.message);
            toast.error('Upload failed: ' + error.message);
        } finally {
            setUploading(false);
        }
    };
    return (
        <section className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Form Fields */}
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                            Video Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            placeholder="Enter an engaging title..."
                            required
                            className="w-full p-4 rounded-xl dark:text-gray-200 border-2 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 placeholder-gray-400"
                            onChange={handleInputChange}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            placeholder="Describe your video content..."
                            rows="4"
                            className="w-full p-4 rounded-xl dark:text-gray-200  border-2 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 placeholder-gray-400 resize-none"
                            onChange={handleInputChange}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="category"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2"
                        >
                            Category
                        </label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleInputChange}
                            className="w-full p-4 rounded-xl border-2 dark:text-gray-200 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                        >
                            <option value="">Select a category</option>
                            <option value="education">Education</option>
                            <option value="entertainment">Entertainment</option>
                            <option value="anime">Anime</option>
                            <option value="technology">Technology</option>
                            <option value="gaming">Gaming</option>
                            <option value="music">Music</option>
                            <option value="sports">Sports</option>
                            <option value="news">News</option>
                            <option value="others">Others</option>
                        </select>
                    </div>
                </div>

                {/* Right Column - File Uploads and Previews */}
                <div className="space-y-6">
                    {/* Video Upload */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-100 mb-2 ">
                            Video File
                        </label>
                        {!videoFile ? (
                            <label className="group cursor-pointer">
                                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-400  rounded-xl flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all duration-200">
                                    <Video className="w-12 h-12 text-gray-400 group-hover:text-blue-500 mb-2" />
                                    <p className="text-gray-700 dark:text-gray-200 group-hover:text-blue-700 font-medium">
                                        Click to upload video
                                    </p>

                                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                                        MP4, AVI, MOV up to 60MB
                                    </p>
                                </div>
                                <input
                                    type="file"
                                    accept="video/*"
                                    className="hidden"
                                    onChange={handleVideoChange}
                                />
                            </label>
                        ) : (
                            <div className="relative rounded-xl overflow-hidden bg-black">
                                <video
                                    src={videoPreview}
                                    controls
                                    className="w-full h-48 object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={removeVideo}
                                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                                    {videoFile.name}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Thumbnail Upload */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-100 mb-2">
                            Thumbnail Image
                        </label>
                        {!thumbnailFile ? (
                            <label className="group cursor-pointer">
                                <div className="w-full h-40 bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-400  rounded-xl flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all duration-200">
                                    <Image className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                                    <p className="text-gray-700 dark:text-gray-100 group-hover:text-blue-600 font-medium">
                                        Click to upload thumbnail
                                    </p>

                                  <p className="text-xs text-gray-600 dark:text-gray-200 mt-1">JPG, PNG up to 5MB</p>

                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleThumbnailChange}
                                />
                            </label>
                        ) : (
                            <div className="relative rounded-xl overflow-hidden">
                                <img
                                    src={thumbnailPreview}
                                    alt="Thumbnail preview"
                                    className="w-full h-40 object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={removeThumbnail}
                                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                                    {thumbnailFile.name}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={uploading || !videoFile}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                    {uploading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Uploading...
                        </>
                    ) : (
                        <>
                            <Upload className="w-5 h-5" />
                            Upload Video
                        </>
                    )}
                </button>
            </div>
        </section>
    )
}

export default UploadVideos
