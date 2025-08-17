import VideoModal from "@/app/components/videoModel";
import { notFound } from "next/navigation";


export default async function VideoPage({ params }) {
   const { id } = await params; 

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/videos/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) return notFound();
  const {video} = await res.json();
  
  

  return(
  <main className="absolute top-15 left-0 right-0 bottom-0 z-40  flex items-start justify-center overflow-y-auto p-1 sm:p-2 md:p-4">
         <VideoModal playingVideo={video} />
    </main>
  )
}
