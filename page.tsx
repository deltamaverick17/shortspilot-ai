"use client";

import { useRef, useState } from "react";
import {
  Aperture, BarChart3, CalendarClock, CheckCircle2, ChevronDown, CircleHelp,
  Clapperboard, CloudUpload, FileVideo2, Film, LayoutDashboard, Link2,
  ListVideo, Menu, MoreHorizontal, Play, Plus, Scissors, Settings, Sparkles,
  UploadCloud, Youtube, Zap
} from "lucide-react";

type VideoFile = { name: string; size: string; url: string };

export default function Home() {
  const picker = useRef<HTMLInputElement>(null);
  const [video, setVideo] = useState<VideoFile | null>(null);
  const [notice, setNotice] = useState("Your workspace is ready. Upload a video to begin.");
  const [active, setActive] = useState("Overview");

  function onFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("video/")) { setNotice("Please select a video file."); return; }
    if (file.size > 2 * 1024 * 1024 * 1024) { setNotice("This demo accepts files up to 2 GB. Configure cloud uploads for larger files."); return; }
    const url = URL.createObjectURL(file);
    setVideo({ name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`, url });
    setNotice("Video selected. Cloud upload and AI processing will be connected in the next development stage.");
  }

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "My videos", icon: Film },
    { label: "AI clip studio", icon: Scissors },
    { label: "Publishing queue", icon: CalendarClock },
    { label: "Analytics", icon: BarChart3 },
  ];

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-icon"><Aperture size={21}/></div><span>shorts<span className="brand-accent">pilot</span><small>AI STUDIO</small></span></div>
        <div className="workspace"><div className="avatar">P</div><div><b>My workspace</b><small>Free workspace</small></div><ChevronDown size={15}/></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{nav.map(({label, icon: Icon}) => <button key={label} className={`nav-item ${active===label?"selected":""}`} onClick={()=>{setActive(label); if(label!=="Overview") setNotice(`${label} module selected. This module will be enabled as we build the next stages.`);}}><Icon size={18}/>{label}{label==="Publishing queue" && <span className="nav-count">0</span>}</button>)}</nav>
        <div className="nav-label tools-label">PREFERENCES</div>
        <button className="nav-item" onClick={()=>setNotice("Settings will be added with account authentication.")}><Settings size={18}/>Settings</button>
        <button className="nav-item" onClick={()=>setNotice("Help centre coming soon.")}><CircleHelp size={18}/>Help centre</button>
        <div className="sidebar-bottom"><div className="plan-card"><div className="plan-top"><Zap size={16}/><b>Starter plan</b></div><p>Build your Shorts workflow with AI-powered tools.</p><button onClick={()=>setNotice("Plans and billing will be added later.")}>Explore plans <span>↗</span></button></div><div className="profile"><div className="avatar">P</div><div><b>Parth</b><small>Personal account</small></div><MoreHorizontal size={18}/></div></div>
      </aside>

      <section className="main">
        <header className="topbar"><div className="mobile-brand"><Aperture/> ShortsPilot</div><div className="crumb">Workspace <span>/</span> {active}</div><div className="top-actions"><span className="status-dot"></span><span className="connected-label">All systems normal</span><button className="help-btn" onClick={()=>setNotice("Help centre coming soon.")}><CircleHelp size={17}/></button><div className="avatar small-avatar">P</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">YOUR CREATOR WORKSPACE</div><h1>Good things start with a <span>great clip.</span></h1><p>Turn your long videos into scroll-stopping Shorts.</p></div><button className="primary-btn" onClick={()=>picker.current?.click()}><Plus size={17}/> New project</button></div>
          <div className="notice"><Sparkles size={16}/><span>{notice}</span><button onClick={()=>setNotice("")}>×</button></div>
          <div className="stats">
            <div className="stat-card"><div className="stat-icon purple"><FileVideo2/></div><div className="stat-caption">VIDEOS UPLOADED</div><div className="stat-number">{video ? "1" : "0"} <small>videos</small></div><div className="stat-foot">Your video library</div></div>
            <div className="stat-card"><div className="stat-icon blue"><Scissors/></div><div className="stat-caption">SHORTS CREATED</div><div className="stat-number">0 <small>clips</small></div><div className="stat-foot">AI-generated clips</div></div>
            <div className="stat-card"><div className="stat-icon orange"><CalendarClock/></div><div className="stat-caption">SCHEDULED</div><div className="stat-number">0 <small>posts</small></div><div className="stat-foot">Ready for publishing</div></div>
            <div className="stat-card"><div className="stat-icon green"><Youtube/></div><div className="stat-caption">CHANNEL STATUS</div><div className="stat-number pending">Not connected</div><div className="stat-foot">Connect YouTube to publish</div></div>
          </div>

          <div className="section-heading"><div><h2>Start creating</h2><p>Upload a long video and let ShortsPilot do the heavy lifting.</p></div><span className="step-pill">STEP 01 / 04</span></div>
          <div className="upload-layout">
            <div className="upload-card">
              <div className="upload-art"><div className="upload-ring"><CloudUpload size={32}/></div><div className="spark spark-one">✦</div><div className="spark spark-two">✧</div></div>
              <h3>{video ? "Your video is selected" : "Drop your long video here"}</h3>
              <p>{video ? video.name : "Upload a file to start finding your best moments."}</p>
              <input ref={picker} type="file" accept="video/*" hidden onChange={e=>onFile(e.target.files?.[0])}/>
              <div className="upload-buttons"><button className="primary-btn" onClick={()=>picker.current?.click()}><UploadCloud size={17}/>{video ? "Choose another video" : "Choose video"}</button><span>MP4, MOV · Up to 2 GB demo limit</span></div>
              {video && <div className="file-chip"><FileVideo2 size={17}/><span>{video.name}<small>{video.size}</small></span><CheckCircle2 size={17} className="check"/></div>}
            </div>
            <div className="workflow-card"><div className="workflow-title"><div><h3>Your workflow</h3><p>Four simple steps to publish</p></div><Sparkles size={19}/></div>
              {[["01","Upload video","Add your original long-form video",CheckCircle2],["02","Find highlights","AI detects engaging moments",Scissors],["03","Create Shorts","Auto crop, captions and polish",Clapperboard],["04","Publish & grow","Schedule to your YouTube channel",Youtube]].map(([n,t,d,I])=>{const Icon=I as typeof CheckCircle2;return <div className="workflow-step" key={String(n)}><div className="step-number">{String(n)}</div><div className="step-copy"><b>{String(t)}</b><small>{String(d)}</small></div><Icon size={17} className="step-icon"/></div>})}
              <div className="workflow-footer"><span className="status-dot"></span> Automation setup in progress</div>
            </div>
          </div>
          <div className="section-heading recent-heading"><div><h2>Recent projects</h2><p>Your latest video projects will appear here.</p></div><button className="text-btn" onClick={()=>setActive("My videos")}>View library ↗</button></div>
          <div className="empty-state"><div className="empty-icon"><ListVideo size={25}/></div><b>No projects yet</b><p>Upload your first video to see your projects here.</p></div>
          <footer>© 2026 ShortsPilot AI <span>Made for creators, powered by AI <Sparkles size={13}/></span></footer>
        </div>
      </section>
    </main>
  );
}
