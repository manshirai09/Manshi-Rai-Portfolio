import React, { useState } from "react";
import { Video } from "../types";
import { Play, Plus, Trash2, Video as VideoIcon, Sparkles, X, XCircle } from "lucide-react";

interface MotionShowcaseProps {
  videos: Video[];
  darkMode: boolean;
  onAddVideo: (video: { title: string; url: string; duration: string; thumbnail: string }) => void;
  onDeleteVideo: (id: string) => void;
}

export default function MotionShowcase({ videos, darkMode, onAddVideo, onDeleteVideo }: MotionShowcaseProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  // States for adding a new motion work
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newDuration, setNewDuration] = useState("");
  const [newThumbnail, setNewThumbnail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) {
      alert("Please provide at least a video title.");
      return;
    }

    onAddVideo({
      title: newTitle,
      url: newUrl || "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-31742-large.mp4",
      duration: newDuration || "1:00",
      thumbnail: newThumbnail || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
    });

    setNewTitle("");
    setNewUrl("");
    setNewDuration("");
    setNewThumbnail("");
    setModalOpen(false);
  };

  return (
    <section id="motion" className="py-24 relative overflow-hidden bg-[#E0D7FF]/8 dark:bg-indigo-950/20">
      <div className="absolute top-[30%] left-[-15%] w-96 h-96 rounded-full bg-linear-to-tr from-[#E0D7FF]/30 to-[#FFD6E8]/10 blur-3xl animate-float-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
              Cinematic Reels
            </span>
            <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Motion &amp; Video Works
            </h2>
          </div>

          {/* Interactive database trigger */}
          <button
            id="motion-btn-upload"
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#7C5D99] text-white font-bold text-xs tracking-wider uppercase shadow-md shadow-purple-200/40 dark:shadow-purple-950/20 transform hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#FF9B71]" />
            <span>Upload New Video</span>
          </button>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`group flex flex-col rounded-[2rem] overflow-hidden border transition-all duration-300 relative ${
                darkMode ? "bg-slate-900/60 border-purple-950/80" : "bg-white/40 border-white/50 hover:bg-white shadow-md shadow-purple-100/30 border-4 border-white"
              } hover:-translate-y-1.5`}
            >
              {/* Thumbnail Area */}
              <div className="relative h-[220px] w-full overflow-hidden bg-slate-950">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-95"
                  referrerPolicy="no-referrer"
                />

                {/* Dark overlay showing play button */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <button
                    id={`video-play-${video.id}`}
                    onClick={() => setActiveVideo(video)}
                    className="w-16 h-16 rounded-full bg-white/95 text-[#7C5D99] flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:bg-[#7C5D99] group-hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current ml-1" />
                  </button>
                </div>

                {/* Duration Label */}
                <span className="absolute bottom-3 right-3 text-[10px] font-bold tracking-wider px-2 py-1 rounded bg-black/75 text-white">
                  {video.duration}
                </span>

                {/* Interactive delete option for newly uploaded videos */}
                {video.isCustom && (
                  <button
                    id={`video-del-${video.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      onDeleteVideo(video.id);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-red-500/90 text-white hover:bg-red-600 border border-transparent transition-all cursor-pointer"
                    title="Remove custom motion work"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Title Description */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="flex items-start gap-2.5 mb-2">
                  <VideoIcon className={`w-4 h-4 mt-1 shrink-0 ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`} />
                  <h3 className={`font-sans text-base font-bold tracking-tight line-clamp-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    {video.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className={`text-[10px] uppercase font-bold tracking-widest ${
                    darkMode ? "text-purple-300/50" : "text-[#7C5D99]/50"
                  }`}>
                    {video.isCustom ? "Custom Upload" : "Featured Reel"}
                  </span>
                  <button
                    onClick={() => setActiveVideo(video)}
                    className={`text-xs font-bold hover:underline cursor-pointer ${
                      darkMode ? "text-[#FF9B71]" : "text-[#7C5D99]"
                    }`}
                  >
                    Play Reel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Upload DB Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <div
              className={`w-full max-w-md rounded-3xl p-6 sm:p-8 relative border shadow-2xl ${
                darkMode ? "bg-slate-900 border-purple-950 text-white" : "bg-white border-purple-100 text-slate-800"
              }`}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-purple-100/10"
              >
                <XCircle className="w-6 h-6 text-pink-400 hover:text-pink-500" />
              </button>

              <h3 className="font-serif text-2.5xl font-bold mb-6 text-center text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-500 to-amber-500">
                Upload New Motion Graphic
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Reel Title</label>
                  <input
                    id="form-vid-title"
                    type="text"
                    required
                    placeholder="e.g. 3D Fluid Glass Morphics Render"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                      darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Video URL (.mp4)</label>
                    <input
                      id="form-vid-url"
                      type="url"
                      placeholder="Optional layout link"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Duration</label>
                    <input
                      id="form-vid-dur"
                      type="text"
                      placeholder="e.g. 0:45"
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Thumbnail URL Link</label>
                  <input
                    id="form-vid-thumb"
                    type="url"
                    placeholder="Unsplash art cover link"
                    value={newThumbnail}
                    onChange={(e) => setNewThumbnail(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                      darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                    }`}
                  />
                </div>

                <div className={`p-4 rounded-xl text-xs flex gap-2.5 leading-relaxed ${
                  darkMode ? "bg-purple-950/20 text-purple-300" : "bg-purple-50 text-purple-700"
                }`}>
                  <Sparkles className="w-5 h-5 shrink-0 text-pink-400" />
                  <p>
                    All videos are written directly to your isolated cloud filesystem backend. They persist across preview page reloads!
                  </p>
                </div>

                <button
                  id="form-vid-submit"
                  type="submit"
                  className="mt-2 w-full py-3.5 rounded-xl bg-linear-to-r from-purple-500 to-pink-500 text-white text-xs font-extrabold tracking-widest uppercase shadow-md cursor-pointer"
                >
                  Upload &amp; Save
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Video Cinema Playback Player Modal */}
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="w-full max-w-4xl rounded-2xl overflow-hidden relative border border-white/10 bg-slate-950">
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-slate-800 border border-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative pt-[56.25%] w-full bg-slate-950">
                <video
                  src={activeVideo.url}
                  className="absolute inset-0 w-full h-full object-contain"
                  controls
                  autoPlay
                  loop
                />
              </div>

              <div className="p-6 bg-slate-900 text-white">
                <span className="text-xs uppercase tracking-wider font-extrabold text-pink-400">Now Playing Reel</span>
                <h3 className="font-serif text-xl font-bold mt-1 text-purple-100">{activeVideo.title}</h3>
                <p className="text-slate-400 text-xs mt-1">Duration: {activeVideo.duration} • Cloud Hosted Video File Asset</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
