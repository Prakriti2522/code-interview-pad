import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import Editor from "@monaco-editor/react";
import axios from "axios";
import { v4 as uuidV4 } from "uuid";
import TopBar from "./TopBar";
import RightPanel from "./RightPanel";
import Whiteboard from "./Whiteboard";
import { dsaQuestions } from "./dsaQuestions";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
const socket = io(BACKEND_URL);

const defaultCode = {
  javascript: 'console.log("Hello Interviewer!");',
  python: 'name = input()\nprint("Hello", name)',
  cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello Interviewer!";\n    return 0;\n}',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello Interviewer!");\n    }\n}',
};

const fileExt = { javascript: "js", python: "py", cpp: "cpp", java: "java" };

export default function App() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [activeTab, setActiveTab] = useState("code");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(defaultCode.javascript);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userCount, setUserCount] = useState(1);
  const [seconds, setSeconds] = useState(2700);
  const [timerRunning, setTimerRunning] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const urlRoom = new URLSearchParams(window.location.search).get("room");
    if (urlRoom) setRoomId(urlRoom);
  }, []);

  useEffect(() => {
    socket.on("sync-state", (state) => {
      if (state.language) setLanguage(state.language);
      if (state.code) setCode(state.code);
      if (state.input) setInput(state.input);
      if (state.output) setOutput(state.output);
    });
    socket.on("receive-code", setCode);
    socket.on("receive-language", setLanguage);
    socket.on("receive-input", setInput);
    socket.on("receive-output", setOutput);
    socket.on("user-count", setUserCount);
    socket.on("receive-message", (msg) => setMessages((prev) => [...prev, msg]));
    socket.on("receive-timer", ({ isRunning, seconds: s }) => {
      setTimerRunning(isRunning);
      setSeconds(s);
    });
    return () => socket.off();
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setSeconds((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const toggleTimer = () => {
    const next = !timerRunning;
    setTimerRunning(next);
    socket.emit("timer-action", { roomId, isRunning: next, seconds });
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSeconds(2700);
    socket.emit("timer-action", { roomId, isRunning: false, seconds: 2700 });
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = {
      sender: username || "User",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, msg]);
    socket.emit("send-message", { roomId, ...msg });
    setChatInput("");
  };

  const joinRoom = () => {
    if (!roomId.trim() || !username.trim()) return alert("Apna Naam aur Room ID dono daalein!");
    socket.emit("join-room", roomId);
    setJoined(true);
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/?room=${roomId}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `solution_${roomId}.${fileExt[language] || "txt"}`;
    a.click();
  };

  const handleQuestionChange = (e) => {
    const key = e.target.value;
    if (key === "none") return;
    const starter = dsaQuestions[key].code[language];
    setCode(starter);
    socket.emit("code-change", { roomId, code: starter });
  };

  const handleCodeChange = (val) => {
    setCode(val);
    socket.emit("code-change", { roomId, code: val });
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setCode(defaultCode[lang]);
    socket.emit("language-change", { roomId, language: lang });
    socket.emit("code-change", { roomId, code: defaultCode[lang] });
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    socket.emit("input-change", { roomId, input: e.target.value });
  };

  const runCode = async () => {
    setLoading(true);
    setOutput("Running...");
    try {
      const res = await axios.post(`${BACKEND_URL}/run`, { language, code, input });
      setOutput(res.data.output);
      socket.emit("output-change", { roomId, output: res.data.output });
    } catch {
      setOutput("Error: Backend server se connect nahi ho paya.");
    }
    setLoading(false);
  };

  if (!joined) {
    return (
      <div style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#0f172a", color: "white", fontFamily: "sans-serif" }}>
        <h1 style={{ marginBottom: "8px" }}>💻 Real-Time Code & Interview Pad</h1>
        <p style={{ color: "#94a3b8", marginBottom: "24px" }}>Apna naam aur Room ID daalkar interview shuru karein</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "300px" }}>
          <input type="text" placeholder="Apna Naam daalein..." value={username} onChange={(e) => setUsername(e.target.value)} style={{ padding: "12px", borderRadius: "6px", border: "1px solid #334155", background: "#1e293b", color: "white", fontSize: "15px" }} />
          <input type="text" placeholder="Room ID daalein..." value={roomId} onChange={(e) => setRoomId(e.target.value)} style={{ padding: "12px", borderRadius: "6px", border: "1px solid #334155", background: "#1e293b", color: "white", fontSize: "15px" }} />
          <button onClick={joinRoom} style={{ padding: "12px", background: "#22c55e", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "15px" }}>Join Interview Room</button>
        </div>
        <p style={{ marginTop: "18px", fontSize: "14px", color: "#94a3b8" }}>
          Naya room chahiye? <span onClick={() => setRoomId(uuidV4().slice(0, 8))} style={{ color: "#38bdf8", cursor: "pointer", textDecoration: "underline", fontWeight: "bold" }}>Generate Room ID</span>
        </p>
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#1e1e1e", color: "white", fontFamily: "sans-serif" }}>
      <TopBar roomId={roomId} copiedLink={copiedLink} onCopyLink={copyInviteLink} userCount={userCount} seconds={seconds} timerRunning={timerRunning} onToggleTimer={toggleTimer} onResetTimer={resetTimer} onQuestionChange={handleQuestionChange} language={language} onLanguageChange={handleLanguageChange} onDownload={downloadCode} onRun={runCode} loading={loading} />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: "62%", borderRight: "1px solid #333", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", background: "#18181b", borderBottom: "1px solid #333" }}>
            <button onClick={() => setActiveTab("code")} style={{ padding: "8px 16px", background: activeTab === "code" ? "#1e1e1e" : "transparent", color: activeTab === "code" ? "#38bdf8" : "#a1a1aa", border: "none", borderBottom: activeTab === "code" ? "2px solid #38bdf8" : "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>
              💻 Code Editor
            </button>
            <button onClick={() => setActiveTab("board")} style={{ padding: "8px 16px", background: activeTab === "board" ? "#1e1e1e" : "transparent", color: activeTab === "board" ? "#38bdf8" : "#a1a1aa", border: "none", borderBottom: activeTab === "board" ? "2px solid #38bdf8" : "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>
              🎨 Whiteboard
            </button>
          </div>
          <div style={{ flex: 1, display: activeTab === "code" ? "block" : "none" }}>
            <Editor height="100%" language={language} theme="vs-dark" value={code} onChange={handleCodeChange} options={{ fontSize: 15, minimap: { enabled: false } }} />
          </div>
          <div style={{ flex: 1, display: activeTab === "board" ? "block" : "none" }}>
            <Whiteboard socket={socket} roomId={roomId} />
          </div>
        </div>
        <RightPanel input={input} onInputChange={handleInputChange} output={output} messages={messages} chatInput={chatInput} onChatInputChange={(e) => setChatInput(e.target.value)} onSendMessage={sendMessage} />
      </div>
    </div>
  );
}