import type { Video } from "@/core/types";

interface VideoPlayerProps {
  video: Video;
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  if (!video) return null;

  return (
    <div className="aspect-video overflow-hidden rounded-3xl mt-12">
      <video
        controls
        preload="none"
        playsInline
        poster={video.poster}
        className="h-full w-full"
      >
        <source src={video.src} type="video/mp4" />
      </video>
    </div>
  );
}
