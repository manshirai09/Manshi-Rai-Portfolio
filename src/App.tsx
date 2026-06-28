import React, { useState, useEffect } from "react";
import { Project, Video, Stat, ContactMessage, PortfolioData } from "./types";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import MotionShowcase from "./components/MotionShowcase";
import StatsSection from "./components/StatsSection";
import ContactSection from "./components/ContactSection";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import ReactHelmet from "./components/ReactHelmet";
import { Sparkles, Database, ExternalLink, RefreshCw } from "lucide-react";

// Client-side Firebase Imports
import { db, auth, googleProvider, OperationType, handleFirestoreError } from "./lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  addDoc, 
  updateDoc, 
  query, 
  orderBy, 
  getDocFromServer
} from "firebase/firestore";

const SECTION_METADATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "Manshi Rai | Creative Developer & Visual Designer Portfolio",
    description: "Explore the progressive design portfolio of Manshi Rai. Interactive digital worlds, brand identities, UI/UX systems, and cinema motion graphic showreels."
  },
  about: {
    title: "About Manshi Rai | Visual Philosophy & Story",
    description: "Discover the artistic philosophy, attention to detail, and creative process behind Manshi Rai's responsive front-end layouts and high-vibe spaces."
  },
  skills: {
    title: "Skills & Interactive Tech Toolbox | Manshi Rai",
    description: "Explore Manshi Rai's expert tools: Figma, Adobe After Effects, Photoshop, Illustrator, and responsive styling systems."
  },
  projects: {
    title: "Featured Studio & Lab Projects | Manshi Rai Portfolio",
    description: "Dive into a showcase of custom brand identities, mobile applications, and high-fidelity project cards developed for leading digital innovators."
  },
  motion: {
    title: "Kinetic Motion Graphic Reels & Video Showcase",
    description: "Experience professional high-fidelity cinematic video campaigns, interactive vector overlays, and responsive rendering compositions by Manshi Rai."
  },
  stats: {
    title: "Professional Impact and Client Stats | Manshi Rai",
    description: "A look at Manshi Rai's professional stats: custom projects completed, client reviews, interactive milestones, and creative co-laborations."
  },
  contact: {
    title: "Hire Manshi Rai | Secure Messaging & Project Inquiries",
    description: "Get in touch for freelance engagements, studio co-labs, or branding system consults. Securely submit messaging inquiries directly to our database."
  },
  admin: {
    title: "CMS Database Console & Backoffice | Portfolio System",
    description: "Secure interactive admin console to manage live digital portfolio databases. Configure list projects, video assets, and read message inquiry receipts."
  }
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showAdmin, setShowAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>("home");
  
  // Storage lists from DB
  const [projects, setProjects] = useState<Project[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);

  // Firebase Auth user states
  const [user, setUser] = useState<any>(null);
  const [isAdminUser, setIsAdminUser] = useState<boolean>(false);

  // Intersection Observer scroll spy system for SEO Section tracking
  useEffect(() => {
    if (showAdmin) {
      setActiveSection("admin");
      return;
    }

    const sections = ["home", "about", "skills", "projects", "motion", "stats", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // Trigger when section occupies the mid-viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [showAdmin]);


  // Sync dark class on mount and theme modification
  useEffect(() => {
    // Check localStorage
    const savedTheme = localStorage.getItem("manshi-theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("manshi-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("manshi-theme", "light");
    }
  }, [darkMode]);

  // Read portfolio details on mount
  useEffect(() => {
    // Auth state observer listener
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.email === "raiisahab009@gmail.com" && currentUser.emailVerified) {
        setIsAdminUser(true);
      } else {
        setIsAdminUser(false);
      }
    });

    // Test Firestore cloud connection on startup (as mandated)
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, "test", "connection"));
        console.log("Firebase Connection verified successfully.");
      } catch (error) {
        if (error instanceof Error && error.message.includes("offline")) {
          console.error("Please check your Firebase configuration or network status.", error);
        }
      }
    }
    testConnection();

    return () => unsubscribeAuth();
  }, []);

  // Real-time Firestore synchronizer streams
  useEffect(() => {
    setLoading(true);

    const unsubProjects = onSnapshot(collection(db, "projects"), (snapshot) => {
      const plist: Project[] = [];
      snapshot.forEach((doc) => {
        plist.push({ id: doc.id, ...doc.data() } as Project);
      });
      if (plist.length > 0) {
        setProjects(plist);
      }
      setLoading(false);
    }, (error) => {
      console.warn("Portfolio Project snapshot update denied.", error);
      setLoading(false);
    });

    const unsubVideos = onSnapshot(collection(db, "videos"), (snapshot) => {
      const vlist: Video[] = [];
      snapshot.forEach((doc) => {
        vlist.push({ id: doc.id, ...doc.data() } as Video);
      });
      if (vlist.length > 0) {
        setVideos(vlist);
      }
    }, (error) => {
      console.warn("Portfolio Video snapshot update denied.", error);
    });

    const unsubStats = onSnapshot(collection(db, "stats"), (snapshot) => {
      const slist: Stat[] = [];
      snapshot.forEach((doc) => {
        slist.push({ id: doc.id, ...doc.data() } as Stat);
      });
      if (slist.length > 0) {
        slist.sort((a, b) => a.id.localeCompare(b.id));
        setStats(slist);
      }
    }, (error) => {
      console.warn("Portfolio Stats snapshot update denied.", error);
    });

    return () => {
      unsubProjects();
      unsubVideos();
      unsubStats();
    };
  }, []);

  // Contacts listener details (Strict security boundary - only allowed for admin)
  useEffect(() => {
    if (!isAdminUser) {
      setContacts([]);
      return;
    }

    const unsubContacts = onSnapshot(collection(db, "contacts"), (snapshot) => {
      const clist: ContactMessage[] = [];
      snapshot.forEach((doc) => {
        clist.push({ id: doc.id, ...doc.data() } as ContactMessage);
      });
      clist.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setContacts(clist);
    }, (error) => {
      console.error("Contacts list stream error:", error);
    });

    return () => {
      unsubContacts();
    };
  }, [isAdminUser]);

  // Seeding trigger: if Firestore lists are empty and we are authenticated as Admin, seed them immediately!
  useEffect(() => {
    if (isAdminUser && !loading) {
      if (projects.length === 0) {
        seedDatabase();
      } else {
        const hasDev = projects.some((p) => p.category === "Development Work");
        if (!hasDev) {
          console.log("No development projects found in Firestore. Auto-seeding MERN stack masterworks...");
          seedDatabase();
        }
      }
    }
  }, [isAdminUser, projects.length, projects, loading]);

  // Auto-deleter to remove requested development projects (dev-1, dev-2, dev-3) if present in Firestore
  useEffect(() => {
    if (isAdminUser && projects.length > 0) {
      const idsToDelete = ["dev-1", "dev-2", "dev-3"];
      idsToDelete.forEach(async (id) => {
        const found = projects.some((p) => p.id === id);
        if (found) {
          console.log(`Auto-deleting project ${id} per user request...`);
          try {
            await deleteDoc(doc(db, "projects", id));
          } catch (err) {
            console.error(`Error deleting project ${id}:`, err);
          }
        }
      });
    }
  }, [isAdminUser, projects]);

  const seedDatabase = async () => {
    try {
      console.log("Seeding Firestore databases with high-vibe portfolio assets...");
      const res = await fetch("/api/portfolio");
      if (!res.ok) return;
      const localData: PortfolioData = await res.json();

      if (localData.projects && localData.projects.length > 0) {
        for (const proj of localData.projects) {
          await setDoc(doc(db, "projects", proj.id), {
            id: proj.id,
            title: proj.title,
            category: proj.category,
            description: proj.description,
            image: proj.image,
            tags: proj.tags,
            isCustom: proj.isCustom ?? false,
            url: proj.url ?? "",
            github: proj.github ?? ""
          });
        }
      }

      if (localData.videos && localData.videos.length > 0) {
        for (const vid of localData.videos) {
          await setDoc(doc(db, "videos", vid.id), {
            id: vid.id,
            title: vid.title,
            url: vid.url,
            duration: vid.duration,
            thumbnail: vid.thumbnail,
            isCustom: vid.isCustom ?? false
          });
        }
      }

      if (localData.stats && localData.stats.length > 0) {
        for (const st of localData.stats) {
          await setDoc(doc(db, "stats", st.id), {
            id: st.id,
            label: st.label,
            value: st.value
          });
        }
      }

      console.log("Firestore successfully seeded!");
    } catch (err) {
      console.error("Seeding Error:", err);
    }
  };

  // Google Authentication signing helpers
  const handleSignInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Popup Sign-In Failed:", err);
      alert("Sign-In failed: " + String(err));
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign-Out failed:", err);
    }
  };

  // Submit contact message directly to cloud Firestore database!
  const handleSubmitMessage = async (msg: { name: string; email: string; subject: string; message: string }) => {
    const contactId = `contact-${Date.now()}`;
    const newMsgObj = {
      id: contactId,
      name: msg.name,
      email: msg.email,
      subject: msg.subject || "No Subject",
      message: msg.message,
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, "contacts", contactId), newMsgObj);
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `contacts/${contactId}`);
      return false;
    }
  };

  // Delete message record in admin console
  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, "contacts", id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `contacts/${id}`);
    }
  };

  // Post new project to database files
  const handleAddProject = async (newProj: { title: string; category: string; description: string; image: string; tags: string[]; url?: string; github?: string }) => {
    const projId = `proj-${Date.now()}`;
    const payload = {
      id: projId,
      title: newProj.title,
      category: newProj.category,
      description: newProj.description,
      image: newProj.image || "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: Array.isArray(newProj.tags) ? newProj.tags : [newProj.category, "Custom DB"],
      isCustom: true,
      url: newProj.url || "",
      github: newProj.github || ""
    };
    try {
      await setDoc(doc(db, "projects", projId), payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${projId}`);
    }
  };

  // Remove project record
  const handleDeleteProject = async (id: string) => {
    try {
      await deleteDoc(doc(db, "projects", id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  };

  // Post new motion graphic reel
  const handleAddVideo = async (newVid: { title: string; url: string; duration: string; thumbnail: string }) => {
    const vidId = `vid-${Date.now()}`;
    const payload = {
      id: vidId,
      title: newVid.title,
      url: newVid.url || "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-31742-large.mp4",
      duration: newVid.duration || "1:00",
      thumbnail: newVid.thumbnail || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
      isCustom: true
    };
    try {
      await setDoc(doc(db, "videos", vidId), payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `videos/${vidId}`);
    }
  };

  // Remove video record from backend files
  const handleDeleteVideo = async (id: string) => {
    try {
      await deleteDoc(doc(db, "videos", id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `videos/${id}`);
    }
  };

  // Update Stats values in file database
  const handleUpdateStats = async (newStats: Stat[]) => {
    try {
      for (const st of newStats) {
        await setDoc(doc(db, "stats", st.id), {
          id: st.id,
          label: st.label,
          value: st.value
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, "stats");
    }
  };

  // Quick helper to scroll to sections from CTA
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300 ${
        darkMode ? "bg-slate-950 text-white" : "bg-purple-50/50 text-slate-800"
      }`}>
        <div className="relative flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-solid border-purple-200 border-t-purple-600 animate-spin" />
          <h1 className="font-serif font-bold text-lg tracking-wide text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-400 to-amber-400">
            Fetching Manshi's Creative DB...
          </h1>
          <p className="text-xs font-serif italic text-purple-400">Loading custom fullstack portfolio container</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? "gradient-bg-dark text-purple-100" : "gradient-bg-light text-slate-800"}`}>
      
      {/* Dynamic SEO metadata document title and meta description */}
      <ReactHelmet
        title={SECTION_METADATA[activeSection]?.title || SECTION_METADATA.home.title}
        description={SECTION_METADATA[activeSection]?.description || SECTION_METADATA.home.description}
      />

      {/* Dynamic Header Navbar with controls */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showAdmin={showAdmin}
        setShowAdmin={setShowAdmin}
      />

      {/* Main Container Views Wrapper */}
      <main className="w-full relative">
        {showAdmin ? (
          /* Secret CMS Database Control Panel View */
          <AdminDashboard
            projects={projects}
            videos={videos}
            stats={stats}
            contacts={contacts}
            darkMode={darkMode}
            onDeleteMessage={handleDeleteMessage}
            onUpdateStats={handleUpdateStats}
            onAddProject={handleAddProject}
            onDeleteProject={handleDeleteProject}
            onAddVideo={handleAddVideo}
            onDeleteVideo={handleDeleteVideo}
            
            // Firebase Auth passing properties 
            user={user}
            isAdminUser={isAdminUser}
            onSignInWithGoogle={handleSignInWithGoogle}
            onSignOut={handleSignOut}
          />
        ) : (
          /* High-Fidelity Portfolio Main Award Website */
          <>
            <HeroSection
              darkMode={darkMode}
              onViewWork={() => scrollToSection("projects")}
              onLetTalk={() => scrollToSection("contact")}
            />
            
            <AboutSection darkMode={darkMode} />
            
            <SkillsSection darkMode={darkMode} />
            
            <ProjectsSection
              projects={projects}
              darkMode={darkMode}
              onAddProject={handleAddProject}
              onDeleteProject={handleDeleteProject}
            />
            
            <MotionShowcase
              videos={videos}
              darkMode={darkMode}
              onAddVideo={handleAddVideo}
              onDeleteVideo={handleDeleteVideo}
            />
            
            <StatsSection stats={stats} darkMode={darkMode} />
            
            <ContactSection
              darkMode={darkMode}
              onSubmitMessage={handleSubmitMessage}
            />
          </>
        )}
      </main>

      {/* Elegant minimalist credit footer */}
      <Footer darkMode={darkMode} />

      {/* Floating Shortcut Quick-Button to DB backoffice when on Live Portfolio */}
      <button
        id="floating-db-puck"
        onClick={() => setShowAdmin(!showAdmin)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-linear-to-r from-purple-500 via-pink-400 to-amber-400 text-white shadow-xl hover:shadow-purple-300 dark:hover:shadow-purple-900 duration-300 transition-all hover:-translate-y-1 transform cursor-pointer group flex items-center gap-2"
        title="Explore Cloud Database Panel"
      >
        <Database className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-bold leading-none hidden md:inline">
          {showAdmin ? "Return to Portfolio" : "Backend DB Console"}
        </span>
      </button>
    </div>
  );
}
