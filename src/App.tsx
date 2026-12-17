import { useState } from "react";
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Battery, Bot, Camera,
  CalendarClock, Check, Gamepad2, Home, MessageCircle, Mic, Music2, Radio,
  ScanFace, Send, Settings, Shield, Sparkles, Square, Wifi, BookOpen, Users, X
} from "lucide-react";

type Tab = "chat"|"home"|"live"|"remote"|"modes"|"games"|"vision"|"music"|"learn"|"reminders"|"settings";
const modes = ["AI Chat","Friend","Funny","Emotional","Dance","Sleep","Wake Up","Greeting","Story","Quiz","Singing","Thinking","Celebration","Relax","Game","Teaching","Reminder","Custom"];
const games = ["Memory Match","Tic-Tac-Toe","Rock Paper Scissors","Number Guess","Simon Says","Math Challenge","Quick Reaction","Pattern Memory","Word Guess","Light Sequence","Maze Challenge","Odd One Out","Shape Match","Color Match","True or False","Riddle Challenge","Sequence Puzzle","Sound Guess","Catch the Beat","Mini Quiz"];
const initialCam = "http://10.215.149.85:81/stream";

export default function App() {
  const [tab,setTab]=useState<Tab>("chat");
  const [camera,setCamera]=useState(initialCam);
  const [capture,setCapture]=useState("http://10.215.149.85/capture");
  const [chat,setChat]=useState("");
  const [history,setHistory]=useState([{who:"AERO",text:"Hello! I'm AERO. AI Chat is your default mode. What shall we do today?"}]);
  const [speed,setSpeed]=useState(50);
  const [selectedMode,setSelectedMode]=useState("AI Chat");
  const [profiles,setProfiles]=useState<string[]>([]);
  const [person,setPerson]=useState("");
  const [notice,setNotice]=useState("");
  const [station,setStation]=useState("Tune India Radio");
  const [reminder,setReminder]=useState("");
  const [reminders,setReminders]=useState<string[]>([]);
  const [cameraOn,setCameraOn]=useState(true);
  const [ip,setIp]=useState("10.215.149.85");
  const [s3,setS3]=useState("10.215.149.67");

  const items:[Tab,string,typeof Home][]=[
    ["chat","AI Chat",MessageCircle],["home","Home",Home],["live","Live Video",Camera],
    ["remote","Remote",Gamepad2],["modes","Modes",Sparkles],["games","Games",Gamepad2],
    ["vision","Vision",ScanFace],["music","Music",Music2],["learn","Learn",BookOpen],
    ["reminders","Reminders",CalendarClock],["settings","Settings",Settings]
  ];
  const title=items.find(x=>x[0]===tab)?.[1]||"AERO";
  function sendMessage(){const t=chat.trim();if(!t)return;setHistory(h=>[...h,{who:"YOU",text:t},{who:"AERO",text:"The chat interface is ready. Connect your AI provider and backend to enable live AI responses."}]);setChat("");}
  function safeDrive(dir:string){setNotice(`${dir} selected. Motor command protocol is not connected yet; no movement command was sent.`);}
  function addProfile(){if(person.trim()){setProfiles(p=>[...p,person.trim()]);setPerson("");setNotice("Profile label added. Face enrollment engine is not connected yet.");}}
  function addReminder(){if(reminder.trim()){setReminders(r=>[...r,reminder.trim()]);setReminder("");setNotice("Reminder saved in this app session. Cloud scheduling is not connected yet.");}}

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="logo"><Bot/></div><div><b>AERO</b><small>AI ROBOT COMPANION</small></div></div>
      <div className="connection"><i/> APP READY <small>Robot link not configured</small></div>
      <nav>{items.map(([id,label,Icon])=><button key={id} className={tab===id?"nav active":"nav"} onClick={()=>{setTab(id);setNotice("");}}><Icon size={17}/>{label}{id==="chat"&&<em>DEFAULT</em>}</button>)}</nav>
      <div className="safe"><Shield size={15}/> Safety-first controls</div>
    </aside>
    <main>
      <header><div><small>AERO COMPANION</small><h1>{title}</h1></div><div className="status"><span><Wifi size={14}/> Network settings</span><span><Battery size={14}/> Battery N/A</span></div></header>
      {notice&&<div className="notice"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={15}/></button></div>}

      {tab==="chat"&&<div className="two">
        <section className="hero"><span className="tag">● DEFAULT MODE</span><h2>Your AI companion.<br/><i>Always ready.</i></h2><p>Talk, learn, play and manage AERO from one app.</p><button onClick={()=>setTab("live")}> <Camera size={16}/> Open camera</button><button className="ghost" onClick={()=>setTab("modes")}>Explore modes</button><div className="bot-orb"><Bot size={70}/></div></section>
        <section className="panel"><h3><MessageCircle/> Conversation</h3><div className="messages">{history.map((m,i)=><div className="bubble" key={i}><b>{m.who}</b><p>{m.text}</p></div>)}</div><div className="composer"><button title="Voice input"><Mic/></button><input value={chat} onChange={e=>setChat(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMessage()} placeholder="Message AERO..."/><button className="send" onClick={sendMessage}><Send/></button></div><small className="muted">AI service integration required for live replies.</small></section>
      </div>}

      {tab==="home"&&<div className="cards">
        <Card icon={<Bot/>} title="Robot" value="Not connected" note="Configure network / Bluetooth"/>
        <Card icon={<Camera/>} title="Camera" value="Endpoint configured" note={camera}/>
        <Card icon={<Activity/>} title="Vision" value="Face detection tested" note="S3 detector baseline"/>
        <Card icon={<Gamepad2/>} title="Games" value="20 planned" note="Game engines pending"/>
        <Card icon={<CalendarClock/>} title="Reminders" value={`${reminders.length} local`} note="Cloud sync pending"/>
        <Card icon={<Battery/>} title="Battery" value="Unavailable" note="Telemetry pending"/>
      </div>}

      {tab==="live"&&<div className="stack">
        <section className="panel"><div className="row"><h3><Camera/> AERO Live Camera</h3><span className="tag">OV3660</span></div>
          <div className="video">{cameraOn?<img src={camera} alt="AERO camera live stream"/>:<div className="off"><Camera/>Preview paused</div>}<span className="live">● LIVE</span></div>
          <div className="actions"><button onClick={()=>setCameraOn(v=>!v)}>{cameraOn?"Pause preview":"Resume preview"}</button><button onClick={()=>window.open(capture,"_blank","noopener,noreferrer")}>Capture photo</button><button onClick={()=>window.open(camera,"_blank","noopener,noreferrer")}>Open stream</button></div>
        </section>
        <section className="panel"><h3>Camera address</h3><p className="muted">Current camera stream: {camera}</p><p className="muted">Change the camera IP in Settings if your hotspot assigns a new address.</p></section>
        <section className="panel"><h3>Driving controls</h3><Drive onDrive={safeDrive}/><p className="muted">Video and control layout are prepared. Physical motor protocol must be connected and safety-tested.</p></section>
      </div>}

      {tab==="remote"&&<div className="two"><section className="panel"><h3><Gamepad2/> Manual Remote</h3><Drive onDrive={safeDrive}/><label className="range-label">Speed: {speed}%</label><input className="range" type="range" min="10" max="100" value={speed} onChange={e=>setSpeed(+e.target.value)}/><button className="stop" onClick={()=>safeDrive("STOP")}>■ EMERGENCY STOP — NOT CONNECTED</button><p className="muted">The stop control is only a UI placeholder until a verified firmware safety command is implemented.</p></section><section className="panel"><h3>Live preview</h3><div className="mini-video"><img src={camera} alt="Camera preview"/></div><button onClick={()=>setTab("live")}>Open live camera</button></section></div>}

      {tab==="modes"&&<div className="mode-grid">{modes.map((m,i)=><button className={selectedMode===m?"mode selected":"mode"} key={m} onClick={()=>{setSelectedMode(m);setNotice(`${m} selected in app. Robot mode protocol is not connected.`);}}><small>MODE {String(i+1).padStart(2,"0")}</small><Sparkles/><b>{m}</b><span>{m==="AI Chat"?"Default startup mode":"Feature integration pending"}</span></button>)}</div>}

      {tab==="games"&&<section className="panel"><h3><Gamepad2/> Game Center — 20 Games</h3><div className="game-grid">{games.map((g,i)=><button key={g} onClick={()=>setNotice(`${g}: game engine and Bluetooth controls are not connected yet.`)}><small>{String(i+1).padStart(2,"0")}</small>{g} <span>›</span></button>)}</div><p className="muted">Game Mode never starts automatically. Games need individual playable engines and controller integration.</p></section>}

      {tab==="vision"&&<div className="two"><section className="panel"><h3><ScanFace/> Face profiles</h3><div className="inline"><input value={person} onChange={e=>setPerson(e.target.value)} placeholder="Person's name"/><button onClick={addProfile}>Add label</button></div>{profiles.map((p,i)=><div className="profile" key={i}><Users size={16}/>{p}<span>Not enrolled</span><button onClick={()=>setProfiles(a=>a.filter((_,n)=>i!==n))}>×</button></div>)}<p className="muted">Face detection is tested. Recognition, enrollment and persistent profile storage still need a compatible model integration.</p></section><section className="panel"><h3>Vision features</h3>{["Face detection","Face recognition","Unknown person detection","Face tracking","Object / animal recognition","Hand gestures","Person following","Obstacle avoidance","Privacy controls"].map((x,i)=><div className="feature" key={x}>{x}<span>{i===0?"DETECTION TESTED":"PLANNED"}</span></div>)}</section></div>}

      {tab==="music"&&<section className="panel"><h3><Music2/> Music & Radio</h3><p className="muted">Selected AERO radio stations</p>{["Tune India Radio","Free FM Top 100 India"].map(s=><button className={station===s?"station active":"station"} key={s} onClick={()=>setStation(s)}><Radio/>{s}{station===s&&<Check/>}</button>)}<p className="muted">Audio playback commands require firmware integration. No SoundCloud subscription integration included.</p></section>}

      {tab==="learn"&&<section className="panel"><h3><BookOpen/> Teaching & Learning</h3><div className="tile-grid">{["Mathematics","Science","History","Geography","Languages","Computer Science","MCQ quizzes","Homework help","Stories"].map(x=><button key={x} onClick={()=>setNotice(`${x} selected. AI teaching service integration pending.`)}>{x} →</button>)}</div></section>}

      {tab==="reminders"&&<section className="panel"><h3><CalendarClock/> Reminder Center</h3><div className="inline"><input value={reminder} onChange={e=>setReminder(e.target.value)} placeholder="Add a reminder label"/><button onClick={addReminder}>Add</button></div>{reminders.map((r,i)=><div className="feature" key={i}>{r}<button onClick={()=>setReminders(a=>a.filter((_,n)=>n!==i))}>Delete</button></div>)}<p className="muted">This starter stores reminders only for the current app session. Cloudflare D1 scheduling and robot announcements are not connected.</p></section>}

      {tab==="settings"&&<div className="two"><section className="panel"><h3><Wifi/> Network settings</h3><label>ESP32-CAM IP<input value={ip} onChange={e=>setIp(e.target.value)}/></label><label>ESP32-S3 IP<input value={s3} onChange={e=>setS3(e.target.value)}/></label><button onClick={()=>{setCamera(`http://${ip}:81/stream`);setCapture(`http://${ip}/capture`);setNotice("Camera URLs updated for this session.");}}>Apply camera IP</button></section><section className="panel"><h3><Settings/> Device settings</h3>{["Bluetooth device selection","AI provider and API settings","Voice / TTS settings","Microphone and speaker","OLED eye animations","LED controls","Servo calibration","Motor calibration","Battery telemetry","Firmware version and updates","Diagnostics and logs","Privacy and camera permissions","Quiet hours / Do Not Disturb"].map(x=><div className="feature" key={x}>{x}<span>INTEGRATION PENDING</span></div>)}</section></div>}
      <footer>AERO Companion • Fresh starter source • Hardware actions require verified integrations.</footer>
    </main>
  </div>;
}

function Card({icon,title,value,note}:{icon:React.ReactNode,title:string,value:string,note:string}){return <section className="panel card"><div>{icon}</div><small>{title}</small><b>{value}</b><p>{note}</p></section>}
function Drive({onDrive}:{onDrive:(direction:string)=>void}){return <div className="pad"><i/><button onClick={()=>onDrive("FORWARD")}><ArrowUp/></button><i/><button onClick={()=>onDrive("LEFT")}><ArrowLeft/></button><button className="stop-pad" onClick={()=>onDrive("STOP")}><Square/></button><button onClick={()=>onDrive("RIGHT")}><ArrowRight/></button><i/><button onClick={()=>onDrive("REVERSE")}><ArrowDown/></button><i/></div>}
