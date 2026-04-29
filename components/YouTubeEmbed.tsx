export default function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return <div className="aspect-video w-full overflow-hidden rounded-xl shadow"><iframe className="h-full w-full" src={`https://www.youtube.com/embed/${videoId}`} title={title} allowFullScreen /></div>;
}
