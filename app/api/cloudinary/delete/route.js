import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Retry helper with exponential backoff
const deleteVideo = async (publicId, retries = 5, delay = 4000) => {
  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: 'video',
      invalidate: true,
    });
    console.log(`Deleted video: ${publicId}`);
  } catch (error) {
    if (retries > 0 && error.message.includes('Timeout')) {
      console.log(`Retrying deletion for ${publicId}, attempts left: ${retries}`);
      await new Promise(res => setTimeout(res, delay));
      return deleteVideo(publicId, retries - 1, delay * 2);
    }
    console.error(`Final delete failure for ${publicId}:`, error.message);
  }
};

export async function POST(req) {
  try {
    const { publicId } = await req.json();

    if (!publicId) {
      return new Response(JSON.stringify({ msg: 'Missing publicId' }), { status: 400 });
    }

    // Fire-and-forget: trigger deletion but respond instantly
    deleteVideo(publicId); // no await

    return new Response(JSON.stringify({ msg: 'Deletion triggered' }), {
      status: 200,
    });
  } catch (error) {
    console.error("Trigger failed:", error.message);
    return new Response(JSON.stringify({ msg: 'Trigger failed', error: error.message }), {
      status: 500,
    });
  }
}
