import React from "react";
import { dsaQuestions } from "./dsaQuestions";

export default function TopBar({
  roomId,
  copiedLink,
  onCopyLink,
  userCount,
  seconds,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  onQuestionChange,
  language,
  onLanguageChange,
  onDownload,
  onRun,
  loading,
}) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "#252526", borderBottom: "1px solid #333", gap: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <strong>Room:</strong> <span style={{ color: "#38bdf8" }}>{roomId}</span>
        <button onClick={onCopyLink} style={{ padding: "4px 10px", fontSize: "12px", background: copiedLink ? "#16a34a" : "#334155", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>
          {copiedLink ? "✓ Link Copied!" : "🔗 Copy Invite Link"}
        </button>
        <span style={{ background: "#14532d", color: "#4ade80", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" }}>
          🟢 {userCount} Online
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#18181b", padding: "5px 10px", borderRadius: "6px", border: "1px solid #3f3f46" }}>
        <span style={{ fontFamily: "monospace", fontSize: "15px", fontWeight: "bold", color: seconds < 300 ? "#f87171" : "#facc15" }}>
          ⏱ {mins}:{secs}
        </span>
        <button onClick={onToggleTimer} style={{ padding: "3px 8px", fontSize: "11px", background: timerRunning ? "#eab308" : "#22c55e", color: "black", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>
          {timerRunning ? "Pause" : "Start"}
        </button>
        <button onClick={onResetTimer} style={{ padding: "3px 8px", fontSize: "11px", background: "#3f3f46", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Reset
        </button>
      </div>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <select onChange={onQuestionChange} defaultValue="none" style={{ padding: "6px 10px", borderRadius: "4px", background: "#1e293b", color: "#38bdf8", border: "1px solid #38bdf8", fontSize: "13px" }}>
          {Object.entries(dsaQuestions).map(([key, q]) => (
            <option key={key} value={key}>{q.title}</option>
          ))}
        </select>

        <select value={language} onChange={onLanguageChange} style={{ padding: "6px 10px", borderRadius: "4px", background: "#334155", color: "white", border: "none", fontSize: "13px" }}>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>

        <button onClick={onDownload} style={{ padding: "6px 12px", background: "#334155", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "13px" }}>
          ⬇ Download
        </button>

        <button onClick={onRun} disabled={loading} style={{ padding: "6px 16px", background: "#22c55e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>
          {loading ? "Running..." : "▶ Run"}
        </button>
      </div>
    </div>
  );
}