import React, { useState, useEffect } from "react";
import { Project, Video, Stat, ContactMessage } from "../types";
import { Trash2, MessageSquare, Briefcase, Video as VideoIcon, Plus, Save, Award, RefreshCw, XCircle, Sun, Moon, Lock, LogOut } from "lucide-react";

interface AdminDashboardProps {
  projects: Project[];
  videos: Video[];
  stats: Stat[];
  contacts: ContactMessage[];
  darkMode: boolean;
  onDeleteMessage: (id: string) => void;
  onUpdateStats: (newStats: Stat[]) => void;
  onAddProject: (proj: any) => void;
  onDeleteProject: (id: string) => void;
  onAddVideo: (vid: any) => void;
  onDeleteVideo: (id: string) => void;
  
  // Firebase Auth additions
  user: any;
  isAdminUser: boolean;
  onSignInWithGoogle: () => void;
  onSignOut: () => void;
}

export default function AdminDashboard({
  projects,
  videos,
  stats,
  contacts,
  darkMode,
  onDeleteMessage,
  onUpdateStats,
  onAddProject,
  onDeleteProject,
  onAddVideo,
  onDeleteVideo,
  user,
  isAdminUser,
  onSignInWithGoogle,
  onSignOut,
}: AdminDashboardProps) {
  // Stat values states
  const [editedStats, setEditedStats] = useState<Stat[]>([...stats]);
  const [activeTab, setActiveTab] = useState<"messages" | "projects" | "videos" | "stats">("messages");
  const [adminDarkMode, setAdminDarkMode] = useState<boolean>(darkMode);

  // Project Quick Form States
  const [pTitle, setPTitle] = useState("");
  const [pCat, setPCat] = useState("UI/UX Design");
  const [pDesc, setPDesc] = useState("");

  // Sync editedStats immediately when the real-time cloud data stream refreshes
  useEffect(() => {
    setEditedStats(stats);
  }, [stats]);

  const handleStatChange = (id: string, value: string) => {
    setEditedStats(
      editedStats.map((st) => (st.id === id ? { ...st, value } : st))
    );
  };

  const handleStatsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStats(editedStats);
    alert("Stats updated live in cloud Firestore!");
  };

  const submitProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle || !pDesc) return;
    onAddProject({
      title: pTitle,
      category: pCat,
      description: pDesc,
      image: "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: [pCat, "Custom DB"]
    });
    setPTitle("");
    setPDesc("");
    alert("Project appended successfully!");
  };

  // Google Sign-In Gate
  if (!user) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6 relative z-10 w-full text-center">
        <div className={`p-8 sm:p-12 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-[#7C5D99]" />
          </div>
          <h3 className={`font-sans text-2xl font-extrabold mb-3 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            CMS Administrator Login
          </h3>
          <p className={`text-sm mb-8 leading-relaxed ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Welcome to Manshi Rai's digital backoffice core. Please sign in with Google to securely manage live projects and view enquiries.
          </p>

          <button
            onClick={onSignInWithGoogle}
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl font-bold bg-[#7C5D99] text-white hover:bg-[#6b4d88] transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    );
  }

  // Access Restriction Gate for standard users
  if (!isAdminUser) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6 relative z-10 w-full text-center">
        <div className={`p-8 sm:p-12 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className={`font-sans text-2xl font-extrabold mb-3 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Access Restricted
          </h3>
          <p className={`text-sm mb-1 leading-relaxed ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Successfully signed in as:
          </p>
          <div className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-[#7C5D99] dark:text-purple-300 font-bold max-w-xs mx-auto mb-6 truncate">
            {user.email}
          </div>
          <p className={`text-xs mb-8 leading-relaxed ${adminDarkMode ? "text-purple-300/40" : "text-[#6B5A78]"}`}>
            Administrative access is reserved exclusively for the portfolio owner <strong className="text-pink-400">raiisahab009@gmail.com</strong>. Switch your Google account below to request access.
          </p>

          <button
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold bg-slate-800 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out &amp; Switch Account</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 relative z-10 w-full">
      {/* DB Admin Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 border-b border-purple-100/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#E0D7FF]/60 text-[#7C5D99] dark:bg-purple-500/10 dark:text-purple-400 border border-[#E0D7FF] dark:border-purple-500/20 mb-3 animate-pulse-subtle">
            Database Control Panel
          </div>
          <h2 className={`font-sans text-4xl font-extrabold tracking-tight ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Manshi’s Backend CMS Console
          </h2>
          <p className={`text-xs mt-1 ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Reading &amp; writing cloud Firestore records securely through zero-trust attribute security.
          </p>
        </div>

        {/* Dynamic Database Statistics Grid */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          {/* Dashboard Theme Toggle Button */}
          <button
            type="button"
            id="admin-dashboard-theme-toggle"
            onClick={() => setAdminDarkMode(!adminDarkMode)}
            className={`px-4.5 py-2.5 rounded-2xl border text-xs font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center gap-2 cursor-pointer ${
              adminDarkMode
                ? "bg-[#7C5D99]/20 border-purple-900/40 text-purple-200 hover:bg-[#7C5D99]/30"
                : "bg-white/60 border-purple-150 text-[#7C5D99] hover:bg-[#E0D7FF]/30 shadow-xs border-2"
            }`}
            title="Switch Dashboard Theme (Independent of Site Theme)"
          >
            {adminDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light Desk</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#7C5D99]" />
                <span>Dark Desk</span>
              </>
            )}
          </button>

          {/* admin log out button */}
          <button
            onClick={onSignOut}
            className="px-4.5 py-2.5 rounded-2xl border text-xs font-bold bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20 hover:scale-[1.03] cursor-pointer inline-flex items-center gap-2 transition-all"
            title="Sign out of Console"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>

          <div className={`px-4 py-2.5 rounded-2xl border ${adminDarkMode ? "bg-slate-900/60 border-purple-950 animate-float" : "bg-white/40 border-white/50 shadow-xs border-2 border-white"} text-center`}>
            <span className="block font-sans font-bold text-sm text-transparent bg-clip-text bg-linear-to-r from-[#7C5D99] to-[#FF9B71]">{contacts.length}</span>
            <span className={`text-[9px] uppercase font-bold tracking-widest ${adminDarkMode ? "text-purple-300/40" : "text-[#7C5D99]/50"}`}>Messages</span>
          </div>
          <div className={`px-4 py-2.5 rounded-2xl border ${adminDarkMode ? "bg-slate-900/60 border-purple-950 animate-float" : "bg-white/40 border-white/50 shadow-xs border-2 border-white"} text-center`}>
            <span className="block font-sans font-bold text-sm text-transparent bg-clip-text bg-linear-to-r from-[#7C5D99] to-[#FF9B71]">{projects.length}</span>
            <span className={`text-[9px] uppercase font-bold tracking-widest ${adminDarkMode ? "text-purple-300/40" : "text-[#7C5D99]/50"}`}>Projects</span>
          </div>
          <div className={`px-4 py-2.5 rounded-2xl border ${adminDarkMode ? "bg-slate-900/60 border-purple-950 animate-float" : "bg-white/40 border-white/50 shadow-xs border-2 border-white"} text-center`}>
            <span className="block font-sans font-bold text-sm text-transparent bg-clip-text bg-linear-to-r from-[#7C5D99] to-[#FF9B71]">{videos.length}</span>
            <span className={`text-[9px] uppercase font-bold tracking-widest ${adminDarkMode ? "text-purple-300/40" : "text-[#7C5D99]/50"}`}>Videos</span>
          </div>
        </div>
      </div>


      {/* Main Panel grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Control Navigation */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0">
          {[
            { id: "messages", label: "Contact Inquiries", icon: <MessageSquare className="w-4 h-4" /> },
            { id: "projects", label: "Project Repos", icon: <Briefcase className="w-4 h-4" /> },
            { id: "videos", label: "Motion Reels", icon: <VideoIcon className="w-4 h-4" /> },
            { id: "stats", label: "Adjust Stat Values", icon: <Award className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2.5 px-4.5 py-3 rounded-full text-xs font-bold tracking-wide transition-all select-none text-left w-full shrink-0 lg:shrink-1 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#7C5D99] text-white shadow-md shadow-purple-200/40"
                  : adminDarkMode
                  ? "bg-slate-900/50 text-purple-200 border border-purple-950/40 hover:bg-slate-900"
                  : "bg-white/50 text-[#7C5D99] border border-purple-100/50 hover:bg-[#E0D7FF]/30"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Right Side: Control Panels */}
        <div className="lg:col-span-9">
          {/* TAB: Messages list */}
          {activeTab === "messages" && (
            <div className={`p-6 sm:p-8 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
              <h3 className={`font-sans text-xl font-bold mb-6 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                Inbound Creative Requests &amp; Leads
              </h3>

              {contacts.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-12 h-12 text-[#7C5D99]/40 mx-auto mb-3" />
                  <p className={`text-sm ${adminDarkMode ? "text-purple-300/40" : "text-[#6B5A78]"}`}>No inquiries received currently via contact forms.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {contacts.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                        adminDarkMode ? "bg-slate-950/60 border-purple-950 hover:bg-slate-950/80" : "bg-[#E0D7FF]/10 border-purple-100/45 hover:bg-white/60"
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className={`text-xs font-bold ${adminDarkMode ? "text-purple-200" : "text-slate-800"}`}>
                            {msg.name}
                          </span>
                          <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-sm bg-[#E0D7FF] text-[#7C5D99] dark:bg-purple-500/10 dark:text-purple-400`}>
                            {msg.email}
                          </span>
                          <span className="text-[10px] text-pink-400">{new Date(msg.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h4 className={`text-sm font-bold mb-1 ${adminDarkMode ? "text-purple-100/90" : "text-[#4A3B52]"}`}>
                          Subject: {msg.subject}
                        </h4>
                        <p className={`text-xs leading-relaxed ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                          "{msg.message}"
                        </p>
                      </div>

                      <button
                        id={`admin-msg-del-${msg.id}`}
                        onClick={() => onDeleteMessage(msg.id)}
                        className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all shadow-xs cursor-pointer inline-flex self-end sm:self-center"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: Projects admin */}
          {activeTab === "projects" && (
            <div className={`p-6 sm:p-8 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
              <div className={`mb-8 p-6 rounded-[1.5rem] border border-dashed ${adminDarkMode ? "border-purple-500/20" : "border-[#7C5D99]/20 bg-[#E0D7FF]/15"}`}>
                <h4 className={`font-sans text-sm font-bold mb-4 ${adminDarkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>Quick Insert Project (Testing Backend Database Writes)</h4>
                <form onSubmit={submitProject} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Figma Redesign"
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/50 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Category</label>
                    <select
                      value={pCat}
                      onChange={(e) => setPCat(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/50 border-purple-100 text-slate-800"
                      }`}
                    >
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="Social Media Design">Social Media Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Brief Description</label>
                    <input
                      type="text"
                      required
                      placeholder="Brief details..."
                      value={pDesc}
                      onChange={(e) => setPDesc(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/50 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-3 w-full py-2.5 bg-[#7C5D99] text-white text-xs font-bold uppercase rounded-full hover:bg-[#7C5D99]/90 cursor-pointer"
                  >
                    Insert Project Record Into DB
                  </button>
                </form>
              </div>

              <h3 className={`font-sans text-xl font-bold mb-6 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                All Projects in Database Storage
              </h3>

              <div className="flex flex-col gap-3">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      adminDarkMode ? "bg-slate-950/60 border-purple-950" : "bg-[#E0D7FF]/20 border-purple-100/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={proj.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <h4 className="text-xs font-bold">{proj.title}</h4>
                        <span className="text-[10px] text-[#7C5D99] font-semibold">{proj.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#E0D7FF] text-[#7C5D99] dark:bg-purple-500/10 dark:text-purple-400 font-bold uppercase">
                        {proj.isCustom ? "Custom Record" : "Static Demo"}
                      </span>
                      <button
                        onClick={() => onDeleteProject(proj.id)}
                        disabled={!proj.isCustom}
                        className={`p-2 rounded-lg transition-all ${
                          proj.isCustom
                            ? "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 cursor-pointer"
                            : "bg-slate-200/5 text-slate-400 cursor-not-allowed"
                        }`}
                        title={proj.isCustom ? "Delete Record" : "Default records cannot be deleted"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Videos info list */}
          {activeTab === "videos" && (
            <div className={`p-6 sm:p-8 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
              <h3 className={`font-sans text-xl font-bold mb-6 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                Manage Motion Showreels &amp; Play duration
              </h3>

              <div className="flex flex-col gap-3">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      adminDarkMode ? "bg-slate-950/60 border-purple-950" : "bg-[#E0D7FF]/20 border-purple-100/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={vid.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <h4 className="text-xs font-bold">{vid.title}</h4>
                        <span className="text-[10px] text-[#FF9B71] font-semibold">Track duration: {vid.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#FFE8D6] text-[#FF9B71] dark:bg-pink-500/10 dark:text-pink-400 font-bold uppercase">
                        {vid.isCustom ? "Uploaded" : "System Core"}
                      </span>
                      <button
                        onClick={() => onDeleteVideo(vid.id)}
                        disabled={!vid.isCustom}
                        className={`p-2 rounded-lg transition-all ${
                          vid.isCustom
                            ? "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 cursor-pointer"
                            : "bg-slate-200/5 text-slate-400 cursor-not-allowed"
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Stats editing */}
          {activeTab === "stats" && (
            <div className={`p-6 sm:p-8 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
              <h3 className={`font-sans text-xl font-bold mb-2 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                Adjust Live Stat Metrics
              </h3>
              <p className={`text-xs mb-6 ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                These metrics synchronize live with your index pages. Modify these values and save directly!
              </p>

              <form onSubmit={handleStatsSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {editedStats.map((st) => (
                    <div key={st.id} className="p-4.5 rounded-2xl bg-[#E0D7FF]/10 border border-[#E0D7FF]/20">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FF9B71] mb-1">
                        {st.label}
                      </span>
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) => handleStatChange(st.id, e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm font-bold focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-white border-purple-100 text-[#4A3B52]"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <button
                  id="admin-stats-submit"
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#7C5D99] text-white text-xs font-bold uppercase tracking-widest hover:opacity-95 shadow-md shadow-purple-200/40 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-[#FF9B71]" />
                  <span>Synchronous Database Save</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
